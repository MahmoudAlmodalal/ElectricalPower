# GitHub delivery checklist

- [x] Clone and inspect `MahmoudAlmodalal/ElectricalPower` before syncing.
- [x] Preserve the existing repository content unless the user explicitly asked for replacement.
- [x] Copy the VoltGrid Energy frontend and GitHub Pages workflow into the repository.
- [x] Run `pnpm check` and `pnpm build` in the GitHub working copy.
- [x] Commit and push the changes to the selected repository branch.
- [x] Inspect the GitHub Actions workflow status and Pages deployment status.
- [ ] Enable Pages from the repository Settings because the API token cannot change this setting.
- [ ] Report the repository URL and the GitHub Pages URL or explain any remaining GitHub-side setup.
- [ ] Capture the latest failed GitHub Actions deployment error.
- [ ] Fix the Pages deployment configuration or repository Pages setting.
- [ ] Re-run the workflow and verify the published URL.
