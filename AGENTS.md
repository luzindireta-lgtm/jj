<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Keep playback in a root-level RadioProvider so internal navigation never interrupts audio.
- Use only public AzuraCast URLs from radio-config and fetch public metadata in the browser; administrative credentials must never enter the client.
- Compose scenes from independent assets; equipment views consume the root RadioProvider and never create audio. Share opening/resume timing through useDeviceMotion, gate rotation on actual playback and mechanical completion, and respect reduced motion.
- Keep /disco client-rendered inside the root RadioProvider; use one aspect-ratio-locked photographic coordinate plane for the source image, extracted motion layers and accessible controls so resizing cannot misalign them.
- Rotate the photographic vinyl and its label in the same animation frame; crop the label directly from the unchanged scene photograph outside the record's perspective transform to preserve its original appearance.
- Reuse DiscoDisplay for both photographic equipment displays; reading the same root nowPlaying state keeps track changes synchronized without another player or request.
- Keep manually supplied schedule entries in radio-config and prefer configured public schedule data; never seed fictional programs or tracks.
