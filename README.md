# Key Dates

A countdown and calendar tool for therapists working with survivors of organized or ritual abuse. It runs entirely in the browser. Client data is stored only on the device using it and is never sent to this site.

## Files

- `index.html`: the app. You don't need to edit it to add dates.
- `key-dates-data.js`: the date library. Edit this file to add dates.

## Adding a date

Each group in `LIB_GROUPS` has an `items` list. Add a line like this:

```js
['lds-example','Name shown to users','F:06-15'],
```

Fields: `[id, name, rule, length in days (optional), offset in days (optional), note (optional)]`

- **id:** must be unique and **must never change** after publishing, because users' saved selections refer to it. Use a group prefix (`lds-`, `c-`, `cm-`, `us-`, `s-`).
- **Rules:**

| Rule | Meaning | Example |
|---|---|---|
| `F:MM-DD` | Same date every year | `F:12-13` |
| `N:month:nth:weekday` | Nth weekday of a month (nth `-1` = last; weekday 0 = Sun … 6 = Sat) | `N:11:4:4` Thanksgiving |
| `M:nth:weekday` | Every month | `M:1:0` first Sunday |
| `E:n` | Easter + n days | `E:-2` Good Friday |
| `OE:n` | Orthodox Easter + n days | `OE:0` |
| `ADV:n` | First Sunday of Advent + n days | `ADV:14` Gaudete |
| `EPI`, `BAP`, `HF`, `ELEC` | US Epiphany, Baptism of the Lord, Holy Family, Election Day | |
| `F13`, `FM`, `SOL:0-3` | Friday the 13th, full moons, equinoxes/solstices (Mar, Jun, Sep, Dec) | |

Examples:

```js
['lds-gc-apr','General Conference – April (Sat–Sun)','N:4:1:0',2,-1,'Weekend ending on the first Sunday of April.'],
['us-blackfri','Black Friday','N:11:4:4',1,1],
```

**Catholic saints:** add a line to the `GRC` text block in the form `MM-DD|Name|Rank` (rank `S` solemnity, `F` feast, `M` memorial, `O` optional memorial). These IDs are built from the date and name, so don't rename existing saints. If a name must change, add a new line and keep the old one.

**A new group:** add `{g:'short-id',name:'Group name',items:[ ... ]}` to `LIB_GROUPS`.

After editing, open `index.html` locally to check the date appears with the right "next" date in the Library, then commit.

## Hosting on GitHub Pages

Repository → Settings → Pages → Deploy from branch → `main` / root. The app will be at `https://<username>.github.io/<repo>/`.

Saved data is tied to the site address, so keep the same repository name and URL once people are using it.
