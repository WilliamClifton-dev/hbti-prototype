# GitHub SSH 443 Setup

This repository is configured to use GitHub SSH over port `443` instead of the default HTTPS `git push` path.

Use this setup when:

- `git push https://github.com/...` fails because `github.com:443` is blocked or unstable
- `ssh.github.com:443` is reachable from the current machine

## Current working setup

Repository remote:

```powershell
git remote -v
origin  ssh://git@ssh.github.com:443/WilliamClifton-dev/hbti-prototype.git (fetch)
origin  ssh://git@ssh.github.com:443/WilliamClifton-dev/hbti-prototype.git (push)
```

SSH config file:

Path: `C:\Users\HP\.ssh\config`

```sshconfig
Host github.com
  HostName ssh.github.com
  User git
  Port 443
  IdentityFile C:/Users/HP/.ssh/id_rsa_github_nopass
  IdentitiesOnly yes

Host ssh.github.com
  User git
  Port 443
  IdentityFile C:/Users/HP/.ssh/id_rsa_github_nopass
  IdentitiesOnly yes
```

## Important note

The working key is a repository-level deploy key with write access, not a user-level SSH key.

That means:

- it works for this repository
- it does not automatically work for every repository under the same GitHub account

## Verification commands

Check network reachability:

```powershell
Test-NetConnection ssh.github.com -Port 443
```

Check SSH authentication:

```powershell
ssh -T git@github.com
```

Expected result:

```text
Hi WilliamClifton-dev/hbti-prototype! You've successfully authenticated, but GitHub does not provide shell access.
```

Check Git remote access:

```powershell
git ls-remote origin
```

Check push path:

```powershell
git push origin main
```

## Failure patterns

If `git push` fails with:

```text
Permission denied (publickey)
```

check:

1. whether the repository remote still points to `ssh://git@ssh.github.com:443/...`
2. whether `C:\Users\HP\.ssh\config` still points to `id_rsa_github_nopass`
3. whether the deploy key still exists in the repository settings

If `git push` fails with:

```text
Failed to connect to github.com port 443
```

then Git is using the wrong transport path and should be switched back to the SSH 443 remote above.

## Normal workflow

After this setup is in place, standard Git commands work normally:

```powershell
git add .
git commit -m "your message"
git push origin main
```
