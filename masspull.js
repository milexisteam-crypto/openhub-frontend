import { execSync } from "child_process";

function reposAreInSync() {
  try {
    // pobierz najnowsze dane o zdalnym repo
    execSync("git fetch", { stdio: "ignore" });

    const local = execSync("git rev-parse HEAD").toString().trim();
    const remote = execSync("git rev-parse origin/main").toString().trim();

    return local === remote;
  } catch (err) {
    console.error("Git error:", err);
    return false;
  }
}

setInterval(() => {
    if (!reposAreInSync()) {
        console.log("Pulling")
        execSync("git pull", { stdio: "ignore" });
    }
}, 10000)