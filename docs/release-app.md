# The release app

The Release workflow (`.github/workflows/release.yml`) runs release-please as a GitHub App of its own, the release app.
The workflow's own token cannot do the job, for two reasons:

- The "Protect all tags" ruleset blocks every tag except those made by its bypass actors, and GitHub does not accept
  the workflow's own identity as one. The app is the ruleset's only bypass.
- GitHub runs no checks on a pull request opened with the workflow's own token, so the release pull request could
  never merge. One opened by the app runs every check.

Until the app's two secrets exist, the Release workflow ends green with "release app not configured" and does nothing.

## Set it up

It takes about 10 minutes, once.

1. On github.com, click your profile picture, then **Settings**, **Developer settings**, **GitHub Apps**, **New GitHub
   App**.
2. **GitHub App name:** any unique name, for example `all-lights-green-release`. **Homepage URL:** the repository's URL.
   Under **Webhook**, untick **Active**.
3. Under **Repository permissions**, set **Contents**, **Issues** and **Pull requests** to **Read and write**. Leave
   everything else at **No access**. release-please needs contents for tags and releases, pull requests for the release
   pull request, and issues for its labels.
4. Under **Where can this GitHub App be installed?**, choose **Only on this account**, then click **Create GitHub App**.
5. On the app's page, copy the **Client ID**. Under **Private keys**, click **Generate a private key**; a `.pem` file
   downloads.
6. In the app's left sidebar, click **Install App**, then **Install** next to your account. Choose **Only select
   repositories**, pick this repository, and click **Install**.
7. In the repository, open **Settings**, then **Secrets and variables**, **Actions**, **New repository secret**, and add
   two secrets:
   - `RELEASE_APP_CLIENT_ID`, holding the Client ID;
   - `RELEASE_APP_PRIVATE_KEY`, holding the whole content of the `.pem` file.

   Then delete the `.pem` file from your computer.
8. Open **Settings**, **Rules**, **Rulesets**, then "Protect all tags". Under **Bypass list**, click **Add bypass**,
   tick the app, click **Add selected**, then **Save changes**.

## Check it worked

1. On the **Rulesets** page, "Protect all tags" lists the app as its only bypass.
2. Start the Release workflow by hand (Actions, **Release**, **Run workflow**). The run is green, does not say "release
   app not configured", and opens or updates the release pull request when there is something to release.
3. The release pull request runs every required check.

## Replace the key

1. On the app's page, under **Private keys**, click **Generate a private key**.
2. Put the new `.pem` file's content in the `RELEASE_APP_PRIVATE_KEY` secret (**Settings**, **Secrets and variables**,
   **Actions**, the pencil beside it), then delete the file.
3. Back on the app's page, click **Delete** beside the old key.

## Switch it off

- **For a while:** disable the Release workflow (Actions, **Release**, the menu, **Disable workflow**).
- **For good:** remove the app from the "Protect all tags" bypass list, delete the two secrets, and uninstall or delete
  the app.
