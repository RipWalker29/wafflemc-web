# WafflesMP

Landing page estática para el servidor de Minecraft WafflesMP.

## Personalización

Antes de publicar, edita las constantes al principio de `script.js`:

- `SERVER_IP`: la dirección real de Minecraft. Al configurarla, se mostrará y se activará el botón para copiarla.
- `DISCORD_INVITE`: el enlace de invitación a Discord. Al configurarlo, los enlaces de comunidad abrirán esa invitación.

## Publicar con GitHub Pages

El sitio no necesita instalar dependencias ni compilarse.

1. En GitHub, abre **Settings → Pages** y selecciona **GitHub Actions** como fuente de publicación.
2. Sube los cambios a la rama `main`. El workflow de Pages publicará el sitio automáticamente.

```bash
git add .
git commit -m "Publicar sitio WafflesMP"
git push origin main
```

Cuando termine el workflow, el sitio estará en <https://ripwalker29.github.io/wafflemc-web/>.
