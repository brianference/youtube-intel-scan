# Git deploy guide (secure)

## Do not put tokens in the remote URL

Avoid:

```text
https://username:ghp_XXXX@github.com/brianference/youtube-intel-scan.git
```

That writes the PAT into `.git/config` on disk.

## Recommended

```bash
git remote set-url origin https://github.com/brianference/youtube-intel-scan.git
git add -A
git commit -m "your message"
# Authenticate via credential manager, SSH, or a one-shot header — not a stored remote token
git push origin main
```

On Windows with a classic PAT available only in the environment:

```bash
# PowerShell sketch — token never written to remote
$auth = "Authorization: Basic " + [Convert]::ToBase64String(
  [Text.Encoding]::ASCII.GetBytes("x-access-token:$env:GITHUB_TOKEN"))
git -c http.extraHeader="$auth" push origin main
```

## Releases

Tag after meaningful milestones:

```bash
git tag v1.1.0
git push origin v1.1.0
```

Or create a GitHub Release in the UI / API with notes from `CHANGELOG.md`.
