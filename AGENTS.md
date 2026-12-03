<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Store recent lesson history in the existing versioned app state and reuse it for Home and saved-item navigation, so history shares the same privacy, reset, and export behavior as progress.
- Capacitor packages `dist/client`; prerender its concrete routes from the curriculum registry so the bundled app navigates fully offline without a server.
