---
title: 'Installation from binary'
license: 'CC-BY-SA-4.0'
origin_url: 'https://github.com/DanielGibson/DanielGibson.github.io/blob/58362695f743a545d2530508ce42d5fe1eea84a9/content/post/setup-vps-with-wireguard-and-forgejo.md'
---

## Install Forgejo

To download and install Forgejo, you'll need to know your server's CPU architecture.
Once you've determined this, you can download the binary, install pre-requsiites, and
then create user and directories that Forgejo will use.

> **NOTE:** this guide assumes that your server has AMD64 architecture and you'll host on
> the domain git.example.com.

### Download binary and install pre-requisites

First, download the Forgejo binary for your CPU architecture and maybe verify the GPG signature,
as described on [the Forgejo download page](/download/).

Next, copy the downloaded Forgejo binary to `/usr/local/bin/` (renaming it to just "forgejo")
and make it executable:

> **NOTE:** when a line starts with #, it means the command `foo --bar` must be run as root (or with sudo).

```
# cp forgejo-1.21.7-0-linux-amd64 /usr/local/bin/forgejo

# chmod 755 /usr/local/bin/forgejo
```

Make sure `git`, `git-lfs`, and `wget` are installed:

```
# apt install git git-lfs wget
```

###  Create user and directories

Create a user `git` on the system, which Forgejo will use to run.

On **Debian, Ubuntu** and their derivates that's done with:

```
# adduser --system --shell /bin/bash --gecos 'Git Version Control' \
    --group --disabled-password --home /home/git  git
```

On **Linux distributions not based on Debian/Ubuntu** (this should at least work with Red Hat derivates
like Fedora, CentOS etc.), run this instead:

```
# groupadd --system git

# adduser --system --shell /bin/bash --comment 'Git Version Control' \
    --gid git --home-dir /home/git --create-home git
```

Now create the directories Forgejo will use and set access rights appropriately:

```
# mkdir /var/lib/forgejo

# chown git:git /var/lib/forgejo && chmod 750 /var/lib/forgejo
```

This is the directory Forgejo will store its data in, including your git repos.

```
# mkdir /etc/forgejo

# chown root:git /etc/forgejo && chmod 770 /etc/forgejo
```

This is the directory Forgejo's config, called `app.ini`, is stored in. Initially it needs to
be writable by Forgejo, but after the installation you can make it read-only for Forgejo because
then it shouldn't modify it anymore.

### Optional: set up database

If you want to use SQLite as Forgejo's database, nothing needs to be done as it's the default option.

If you need a more powerful database, you can use MySQL/MariaDB or PostgreSQL (apparently SQLite
is good enough for at least 10 users, and might even suffice for more).

See [Forgejo's Database Preparation guide](../database-preparation/) for setup instructions.


## Install systemd service

Forgejo provides a
[systemd service script](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/contrib/systemd/forgejo.service).
Download it to the correct location:

```
# wget -O /etc/systemd/system/forgejo.service \
    https://codeberg.org/forgejo/forgejo/raw/branch/forgejo/contrib/systemd/forgejo.service
```

If you're _not_ using SQLite, but MySQL or MariaDB or PostgreSQL, you'll have to edit that file
(`/etc/systemd/system/forgejo.service`) and uncomment the corresponding `Wants=` and `After=` lines.
Otherwise it _should_ work as it is.

Now enable and start the Forgejo service, so you can go on with the installation:

```
# systemctl enable forgejo.service

# systemctl start forgejo.service
```


## Web-based configuration

You should now be able to access Forgejo in your local web browser, so open http://localhost:3000/.

You should be greeted by Forgejo's "Initial Configuration" screen.
The settings should be mostly self-explanatory, some hints:

- Select the correct database (SQLite3, or if you configured something else in the
  "Set up database" step above, select that and set the corresponding options)

- **Server Domain** should be `git.example.com` (or whatever you're actually using),
  **Forgejo Base URL** should be `http://git.example.com:3000` (assuming you won't change HTTP_PORT a different value than 3000)

- Check the **Server and Third-Party Service Settings** settings for settings that look relevant
  for you.

- It may make sense to create the administrator account right now (**Administrator Account Settings**),
  even more so if you disabled self-registration.

- Most settings can be changed in `/etc/forgejo/app.ini` later, so don't worry about them too much.

Once you're done configuring, click `Install Forgejo` and a few seconds later you should be
on the dashboard (if you created an administrator account) or at the login/register screen, where you
can create an account to then get to the dashboard.

If it doesn't work:

- Make sure the forgejo service started successfully by checking the output of
  `# systemctl status forgejo.service`
  If that indicates an error but the log lines underneath are too incomplete to tell what caused it,
  `# journalctl -n 100 --unit forgejo.service`
  will print the last 100 lines logged by Forgejo.

So far, so good, but we're not quite done yet - some manual configuration in the `app.ini` may be needed.


## Further configuration in `app.ini`

Before making changes in configruation file, stop the forgejo service:

```
# systemctl stop forgejo.service
```

While at it, make `/etc/forgejo/` and the `app.ini` read-only for the git user (Forgejo doesn't
write to it after the initial configuration):

```
# chmod 750 /etc/forgejo && chmod 640 /etc/forgejo/app.ini
```

Now (as root) edit `/etc/forgejo/app.ini`

> **NOTE:** You'll probably find the
> [Configuration Cheat Sheet](../config-cheat-sheet/) and the
> [Example app.ini](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/custom/conf/app.example.ini)
> that contains all options incl. descriptions helpful.

### Large files

Forgejo allows uploading files to git repos through the web interface.
By default the **file size for uploads**
is limited to 3MB per file, and 5 files at once. To increase it, under the `[repository]` section,
add a `[repository.upload]` section with a line like `FILE_MAX_SIZE = 4095`
(that would be 4095MB, about 4GB) and `MAX FILES = 20`
It'll look somehow like this:

```ini
...
[repository]
ROOT = /var/lib/forgejo/data/forgejo-repositories

[repository.upload]
;; max size for files to the repo via web interface, in MB,
;; defaults to 3 (this sets a limit of about 4GB)
FILE_MAX_SIZE = 4095
;; by default 5 files can be uploaded at once, increase to 20
MAX_FILES = 20

[server]
...
```

### Attachments for issues/pull requests

For issues and pull requests the maximum size of attachments is 2MB and the maximum number of files that
can be attached is 5. This can be modified under the `[attachment]` section like:


```ini
[attachment]
ENABLED = true
;; Max size of each file
MAX_SIZE = 4096
;; Max number of files per upload
MAX_FILES = 4
...
```

### LFS data expiry

By default **LFS data uploads expire** after 20 minutes - this can be too short for big files,
slow connections or slow LFS storage (git-lfs seems to automatically restart the upload then -
which means that it can take forever and use lots of traffic)..
If you're going to use LFS with big uploads, increase thus limit, by adding a line
`LFS_HTTP_AUTH_EXPIRY = 180m` (for 180 minutes) to the `[server]` section:

```ini
[server]
;; LFS authentication validity period (in time.Duration), pushes taking longer than this may fail.
LFS_HTTP_AUTH_EXPIRY = 180m
```

### Git timeouts

Similarly there are timeouts for all kinds of git operations, that can be too short.
Increasing all those git timeouts by adding a `[git.timeout]` section
below the `[server]` section:

```ini
;; Git Operation timeout in seconds
;; increase the timeouts, so importing big repos (and presumably
;; pushing large files?) hopefully won't fail anymore
[git.timeout]
DEFAULT = 3600 ; Git operations default timeout seconds
MIGRATE = 6000 ; Migrate external repositories timeout seconds
MIRROR  = 3000 ; Mirror external repositories timeout seconds
CLONE   = 3000 ; Git clone from internal repositories timeout seconds
PULL    = 3000 ; Git pull from internal repositories timeout seconds
GC      = 600  ; Git repository GC timeout seconds
```

They are increased by a factor 10 (by adding a 0 at the end); probably not all these timeouts
need to be increased (and if, then maybe not this much)... use your own judgement.

### LFS Files

By default LFS files are stored in the filesystem, in `/var/lib/forgejo/data/lfs`.
In the `[lfs]` section you can change the `PATH = ...` line to store elsewhere, but you can also
configure Forgejo to store the files in an S3-like Object-Storage like:

```ini

```

### Emailing

If you want to use the systemwide sendmail, enable sending E-Mails by changing the `[mailer]` section like:

```ini
[mailer]
;; send mail with systemwide "sendmail"
ENABLED = true
PROTOCOL = sendmail
FROM = "Forgejo Git" <noreply@yourdomain.com>
```

### Default port

By default Forgejo will listen to the port 3000 but that can be [changed to 80 with HTTP_PORT](../config-cheat-sheet/) like this:

```ini
[server]
HTTP_PORT = 80
```

When you're done editing the app.ini, save it and start the forgejo service again:

```
# systemctl start forgejo.service
```

You can test sending a mail by clicking the user button on the upper right of the Forgejo page
("Profile and Settings"), then `Site Administration`, then `Configuration` and under
`Mailer Configuration` type in your mail address and click `Send Testing Email`.


## General hints

### [Command line interface](../command-line/)

Sometimes you may want/need to use the Forgejo command line interface. Keep in mind that:

- You need to **run it as `git` user**, for example with

  ```
  $ sudo -u git forgejo command --argument
  ```

- You need to specify the **Forgejo work path** before calling `forgejo`. This can be done in two ways:

  1. Command-line argument:

     `--work-path /var/lib/forgejo`

     or

     `-w /var/lib/forgejo`


  2. Environment variable:

     ```
     $ export FORGEJO_WORK_DIR=/var/lib/forgejo
     ```

- You need to specify the path to the config (`app.ini`) with:

  `--config /etc/forgejo/app.ini`

  or

  `-c /etc/forgejo/app.ini`

So, all in all, your command might look like:

```
$ sudo -u git forgejo -w /var/lib/forgejo -c /etc/forgejo/app.ini admin user list
```

### Shell script

**_For convenience_**, you could create a `/usr/local/bin/forgejo.sh` with the following contents:


```bash
#!/bin/sh
sudo -u git forgejo -w /var/lib/forgejo -c /etc/forgejo/app.ini "$@"
```

and make it executable:

```
# chmod 755  /usr/local/bin/forgejo.sh
```

Now if you want to call `forgejo` on the commandline (for the default system-wide installation
in `/var/lib/forgejo`), just use

```
$ forgejo.sh admin user list
```

instead of the long line from the previous section.

You can always call `forgejo` and its subcommands with `-h` or `--help` to make it output usage
information like available options and (sub)commands, for example

```
$ forgejo admin user -h
```

to show available subcommands to administrate users on the commandline.
