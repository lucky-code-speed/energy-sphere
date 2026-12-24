# EnergySphere v1.5 - Stage 2 install (Value Chain Academy)

Prerequisite: Stage 1 is installed and committed. No new npm packages are needed.

## 1. Create a branch
    git checkout -b v1.5-stage2

## 2. Extract this ZIP into the project root (the folder that has package.json)
Windows PowerShell, from inside the energysphere folder:

    Expand-Archive -Path ..\energysphere-v1.5-stage2.zip -DestinationPath . -Force

macOS / Linux:

    unzip -o ../energysphere-v1.5-stage2.zip -d .

## 3. Run and verify
    npm run dev       # open http://localhost:3000/academy
    npm run lint
    npm run build

## 4. Commit
    git add .
    git commit -m "feat(v1.5): stage 2 - Value Chain Academy with 5 modules, diagrams and images"

## Rollback
    git checkout main
