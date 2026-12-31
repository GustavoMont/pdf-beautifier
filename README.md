# Reading Plan PDF Tools

This project takes a reading plan from a PDF, extracts its text, and produces a cleaner, more readable version. It also includes a weekly reading task that creates a square image containing the readings for a selected week.

## Requirements

- Node.js 24 or newer
- npm

## Project files and folders

```text
.
├── data-sample/
│   ├── sample/
│   │   └── sample.pdf          # Source PDF used by both tasks
│   └── results/                # Generated files are saved here
├── src/
│   ├── facades/                # Main workflows for each task
│   ├── styles/                 # CSS used to style generated content
│   ├── utils/                  # Input, PDF, data, and rendering helpers
│   └── index.js                # Interactive task menu
├── package.json
└── README.md
```

The input PDF must be named **`sample.pdf`** and placed at **`data-sample/sample/sample.pdf`**. The application uses this file for both tasks. To use a different source PDF, replace that file while keeping the same path and name.

## Install and run

Run these commands from the project root:

```bash
npm install
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The menu offers these options:

1. **Generate reading plan PDF** — extracts text from the source PDF, creates `texts.txt` in the project root, and pauses so you can edit the extracted text. Press Enter in the terminal when you are done. The edited text is used to generate the PDF, and `texts.txt` is removed afterward.
2. **Weekly reading** — asks for a week number from 1 to 52, then creates a weekly reading image. It also pauses for editing the extracted text before generating the image.
0. **Exit** — closes the application.

The manual edit step requires you to open and save `texts.txt` in your editor while the program is paused. Keep one item per line, then return to the terminal and press Enter to continue.

## Generated files

Generated files are written to `data-sample/results/`:

- `output.pdf` — the formatted reading plan PDF.
- `week-read.png` — a 1080 × 1080 image for the selected week.

The `results` directory is created automatically if it does not exist. Running a task again replaces the corresponding output file.

## Styling

Stylesheets are kept in `src/styles/`. The rendering utilities embed CSS into the generated HTML, so the final PDF or image does not depend on a separate stylesheet file.

## Module imports

The project uses Node.js package imports configured in `package.json`. Imports beginning with `#/` point into `src/`; for example, `#/utils/documents/read-pdf.js` resolves to `src/utils/documents/read-pdf.js`.
