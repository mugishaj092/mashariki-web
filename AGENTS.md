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

- Keep home-page scroll video logic in a dedicated browser-effect component; native media seeking maps section scroll progress to video time without server dependencies.
- On the home page, place the project CTA after the scroll video with a viewport-sized negative margin and opaque foreground layer so it covers the video before its timeline ends; retain a negative-margin opaque shared footer and enough foreground height to reach the timeline end, restoring ordinary flow for reduced motion.
