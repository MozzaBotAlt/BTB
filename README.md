<h1 align="center">Beyond the Beaker</h1>

<div align="center">
  <strong>Educational Laboratory Simulator for IGCSE Students</strong>
</div>


# Info

Beyond the Beaker was created by Long Infinity, Lithium class for MozzaBot Development Division(Education) and MRSM Langkawi(Biology Unit) for ScienceShine and other compettions.
Usage of this software is for educational purposes and refer to other references for further understanding and information.

## URL to Simulator
URL to Labsim:
- [Finalized](https://btb-psi.vercel.app)

## Run the backend static server

The backend server is separate from the frontend and serves files from the
sibling `frontend` directory. From the repository root, run:

```powershell
node backend/server.js
```

Open `http://localhost:3000`. The server serves `/` from `frontend/index.html`
and returns a 404 for missing pages. Vercel can continue serving the static
frontend directly with its project root set to `frontend`.

## Subject simulators and offline access

`phy`, `biology`, and `chem` are separate static sites. Serve each directory
as its own site root, for example `python -m http.server 8000 --directory phy`,
and open `http://localhost:8000`. Each site has its own installable PWA and
service worker; installation and service workers require HTTPS or localhost.
The subject menu is available offline after the first successful visit. Other
pages and their local assets are cached as they are visited; open a simulator
online first before relying on it offline. External resources, including the
ChemSim 3D library, are not cached and may require a connection.

The shared `lab-experience.css`, `lab-experience.js`, `service-worker.js`,
`offline.html`, and PWA icons are copied into each subject directory so the
sites can be deployed independently. Keep the copies in sync when updating
them, and bump the service worker cache version when changing its core assets.
Contact: https://contact-mozzabot.vercel.app

## Bugs?
Bugs? Any ideas for improvements? Feedback?
Tell us on:
1. [This Survey](https://tinyurl.com/btbfeedbacksurvey) or;
2. [For faster response](https://github.com/MozzaBotAlt/BTB/blob/main/.github/ISSUE_TEMPLATE/bug-report-sytem.md)
3. [Official MozzaBot Contact Page](https://contact-mozzabot.vercel.app)

## Credits and Acknowledgements
The backbones of BTB

Credits:
1. Ali Mozzabot I... Team Principal...            Website Developer...      [Github](https://github.com/AliMBotI)
2. Eiko...             Right Hand Man(RHM)...     Graphic Designer...       [Github](https://github.com/zhafryanir)

## Achnowledgements:
Shout out to the people who made BTB competitive.

1. Ahmad Ammar bin Zainuddin...                      Advisor
2. Muhammad Norazraa bin Nordin...                   Advisor
3. Muhamad Fakhri bin Kamarul Zaman...               Advisor
4. Muhammad Azmeer bin Arof...                       Presenter
5. People of Maktab Rendah Sains Mara Langkawi...    Supporter

## Notes

Copyright (C) 2025  Ali Mozzabot I, This program comes with ABSOLUTELY NO WARRANTY. This is free software, and you are welcome to redistribute it under certain conditions.
