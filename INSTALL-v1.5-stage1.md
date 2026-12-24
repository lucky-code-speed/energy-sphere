# EnergySphere v1.5 - Stage 1 install

No new npm packages are needed for this stage.

## 1. Create a safe branch
    git checkout -b v1.5-stage1

## 2. Extract this ZIP into the project root (the folder that has package.json)
Windows PowerShell, from inside the energysphere folder:

    Expand-Archive -Path ..\energysphere-v1.5-stage1.zip -DestinationPath . -Force

macOS / Linux:

    unzip -o ../energysphere-v1.5-stage1.zip -d .

(Or extract anywhere and copy the `src` and `public` folders into the project, choosing "Replace".)

## 3. Run and verify
    npm run dev       # open http://localhost:3000
    npm run lint
    npm run build

## 4. Commit
    git add .
    git commit -m "feat(v1.5): stage 1 - redesigned home page, design tokens, header and footer"

## Rollback
    git checkout main
