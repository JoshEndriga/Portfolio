import hashlib
import json
import os
import urllib.request
import urllib.error
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORTFOLIO_PATH = os.path.join(ROOT, "data", "portfolio.json")
OUT_PATH = os.path.join(ROOT, "data", "github-repos.json")


def gh_get(url, token=None):
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "JoshEndriga-Portfolio-Sync",
    }
    if token:
        headers["Authorization"] = f"Bearer {token}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def infer_category(repo):
    lang = (repo.get("language") or "").lower()
    topics = [t.lower() for t in repo.get("topics", [])]
    name = (repo.get("name") or "").lower()
    desc = (repo.get("description") or "").lower()
    blob = f"{name} {desc} {' '.join(topics)}"

    if any(k in blob for k in ["unity", "godot", "game", "rpg", "arcade", "survival", "bait", "void", "senso", "currency"]):
        return "games", "Game"
    if lang in ("c#", "gdscript", "lua"):
        return "games", "Game"
    if lang in ("dart", "kotlin", "java", "swift") or any(k in blob for k in ["flutter", "android", "mobile", "app"]):
        return "mobile", "Mobile App"
    return "web", "Website"


def format_repo(repo):
    cat, type_label = infer_category(repo)
    lang = repo.get("language") or "Repository"
    topics = repo.get("topics") or []
    tags = [t for t in topics[:4]]
    if lang and lang not in tags:
        tags.insert(0, lang)

    return {
        "fullName": repo["full_name"],
        "owner": repo["owner"]["login"],
        "name": repo["name"],
        "title": repo["name"].replace("-", " ").replace("_", " "),
        "category": cat,
        "typeLabel": type_label,
        "stack": lang,
        "description": repo.get("description") or f"Open-source {lang} repository under {repo['owner']['login']}.",
        "url": repo["html_url"],
        "homepage": repo.get("homepage") or "",
        "stars": repo.get("stargazers_count", 0),
        "updatedAt": repo.get("pushed_at") or repo.get("updated_at") or "",
        "tags": tags[:4],
    }


def main():
    token = os.environ.get("GH_SYNC_TOKEN") or os.environ.get("GITHUB_TOKEN") or ""
    with open(PORTFOLIO_PATH, "r", encoding="utf-8") as f:
        portfolio = json.load(f)

    sync_cfg = portfolio.get("githubSync", {})
    primary = sync_cfg.get("primaryUsername", "JoshEndriga")
    accounts = list(sync_cfg.get("accounts", [primary]))
    extra_repos = list(sync_cfg.get("extraRepos", []))
    auto_discover = sync_cfg.get("autoDiscoverOrgs", True)

    discovered_orgs = []
    if auto_discover and primary:
        try:
            orgs = gh_get(f"https://api.github.com/users/{primary}/orgs?per_page=100", token)
            for o in orgs:
                login = o.get("login")
                if login:
                    discovered_orgs.append(login)
                    if login not in accounts:
                        accounts.append(login)
        except Exception as e:
            print(f"Org discovery warning: {e}")

    seen = {}
    for acc in accounts:
        # Try user repos first; if org, /orgs/{acc}/repos works too
        urls = [
            f"https://api.github.com/orgs/{acc}/repos?type=public&per_page=100&sort=updated",
            f"https://api.github.com/users/{acc}/repos?type=owner&per_page=100&sort=updated",
        ]
        repos = None
        for u in urls:
            try:
                repos = gh_get(u, token)
                if isinstance(repos, list):
                    break
            except urllib.error.HTTPError:
                continue
            except Exception as e:
                print(f"Fetch error for {u}: {e}")
                continue
        if not repos:
            print(f"No public repos found for {acc}")
            continue
        for r in repos:
            if r.get("private") or r.get("fork") or r.get("archived"):
                continue
            seen[r["full_name"]] = format_repo(r)

    for full_name in extra_repos:
        if full_name in seen:
            continue
        try:
            r = gh_get(f"https://api.github.com/repos/{full_name}", token)
            if not r.get("private"):
                seen[r["full_name"]] = format_repo(r)
        except Exception as e:
            print(f"Extra repo warning ({full_name}): {e}")

    sorted_repos = sorted(
        seen.values(),
        key=lambda x: x.get("updatedAt", ""),
        reverse=True,
    )

    payload = {
        "syncedAt": datetime.now(timezone.utc).isoformat(),
        "accounts": accounts,
        "discoveredOrgs": discovered_orgs,
        "repos": sorted_repos,
    }

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
    print(f"Synced {len(sorted_repos)} public repositories across {accounts}")


if __name__ == "__main__":
    main()
