# Source

Explore four landmark papers through small, interactive experiments and guided reading of real GitHub repositories. The four threads include 12 challenges and four follow-up exercises.

[Open Source Lab](https://zhangoyini.github.io/Source-Lab/)

## Study across devices

Open the menu and choose **Install app** for platform instructions. Launch once online on each device. The app uses a network-first service worker, so reopening online refreshes cached lessons.

In **Notebook → Sync progress**, create a pairing code on one device and enter it on the other. Pair the installed app if your phone isolates its storage. Keep the code private. Anyone with it can read or add completed questions. Disconnect removes the local pairing only. A separate three-digit snapshot transfers completions manually.

Only the set of solved challenges syncs. A correct answer on either device wins. The database stores a digest of a random 128-bit pairing code and a 12-bit progress mask. Sync runs after correct answers, on reconnect, when returning to the app and every minute while visible. Notes and bookmarks stay local. Export notes before switching devices. GitHub Pages sites under the same hostname share an origin, so only pair on trusted devices and hosting accounts.

## Run locally

Download the repository using **Code → Download ZIP**, extract it, and open **index.html** in a browser. No installation or server is required. For a text-only path, start with the [reading workbook](Source-Workbook.md).

Try **Step** on the first tape. Switch from 0011 to 001 and predict where the machine will stop. Select **Read code** to trace the rule in Python, then check your prediction.

| Paper | Code | Experiment |
| --- | --- | --- |
| Turing · On Computable Numbers | [automata](https://github.com/caleb531/automata) | Trace a tape and identify a missing transition |
| Shannon · A Mathematical Theory of Communication | [SciPy](https://github.com/scipy/scipy) | Compare entropy in bits and nats |
| Nakamoto · Bitcoin | [Bitcoin Core](https://github.com/bitcoin/bitcoin) | Compare accumulated work across two branches |
| Vaswani et al. · Attention Is All You Need | [The Annotated Transformer](https://github.com/harvardnlp/annotated-transformer) | Adjust a query and mask a token |

The interactive examples run locally in JavaScript. Links in the workbook point to the original papers and specific Python or C++ revisions on GitHub. Those links require internet access.


## Publishing

Edit index.html on main. The Publish Source Lab workflow copies the static app to gh-pages and requests a Pages build. Use the Actions tab to track both runs. The live course is served from the gh-pages branch. Never commit private pairing codes, notes or server keys.
