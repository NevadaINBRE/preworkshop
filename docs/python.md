# Installing Python and Visual Studio Code

Because you install **Conda (Miniforge)** first, the latest version of **Python** is already included in your Conda `base` environment. You do **not** need to download a separate Python installer from `python.org` or the Microsoft Store, since having multiple separate Python installations can cause version and package conflicts.

In this workshop, we run Python locally on your computer using **Visual Studio Code (VS Code)** instead of Google Colab.

!!! note "Prerequisites"
    Make sure you have already installed [Conda (Miniforge)](conda.md) (and [WSL](wsl.md) first if you are on Windows) before following the steps below.

## 1. Verify Your Python Installation

Open your terminal (**Ubuntu** WSL terminal on Windows, or **Terminal** on macOS/Linux). You should see `(base)` at the beginning of your command prompt, indicating your Conda base environment is active.

Run the following command to confirm Python is installed and check its version:

```bash
python --version
```

You should see output similar to `Python 3.12.x` (or newer).

Next, verify that `python` points to your Miniforge Conda installation:

```bash
which python
```

The returned path should point inside your `miniforge3` directory (for example, `/home/<username>/miniforge3/bin/python` or `/Users/<username>/miniforge3/bin/python`).

??? info "Troubleshooting: `command not found` or wrong Python?"
    If `python --version` fails or `which python` points to `/usr/bin/python3` instead of `miniforge3`:

    1. Close your terminal window and open a fresh **Ubuntu** (Windows) or **Terminal** (macOS/Linux) window so Conda's shell initialization loads.
    2. Alternatively, reload your shell configuration manually:
       * **Windows (WSL) / Linux:**
         ```bash
         source ~/.bashrc
         ```
       * **macOS:**
         ```bash
         source ~/.zshrc
         ```
    3. Confirm `(base)` appears in your prompt and re-run `python --version`.

## 2. Install Visual Studio Code (VS Code)

**Visual Studio Code** is a free, lightweight code editor (IDE) that supports both Python scripts (`.py`) and interactive Jupyter notebooks (`.ipynb`) locally on your machine.

Navigate to the official [Visual Studio Code Download](https://code.visualstudio.com/download) page and download the installer for your operating system:

=== "Windows"
    Download the **Windows User Installer** (`.exe`) and run it on **Windows itself** (do not try to install VS Code inside Ubuntu WSL).

    1. Accept the license agreement and keep the default installation options.
    2. Make sure **Add to PATH** is checked before completing the installation.
    3. After installing, you will connect VS Code directly into your Ubuntu WSL environment using the **WSL** extension in Step 3 below.

=== "macOS"
    Download the `.zip` archive for your Mac (**Apple Silicon**, **Intel**, or **Universal**).

    1. Unzip the downloaded file if your browser did not unzip it automatically.
    2. Drag **Visual Studio Code.app** into your **Applications** folder.
    3. *(Optional)* To launch VS Code from the Terminal with `code .`, open VS Code, open the Command Palette (`Cmd+Shift+P`), and run **Shell Command: Install 'code' command in PATH**.

=== "Linux"
    Download the `.deb` package (for Ubuntu/Debian) or `.rpm` package (for Fedora/RHEL) and install it using your system package manager (for example, `sudo apt install ./code_*.deb` on Ubuntu/Debian).

## 3. Configure VS Code for Python

### Install Recommended Extensions

Open VS Code, then open the **Extensions** panel (`Ctrl+Shift+X` on Windows/Linux, or `Cmd+Shift+X` on macOS). Search for and install the following extensions (all published by **Microsoft**):

* **Python** — Provides Python language support, syntax highlighting, linting, debugging, and Conda environment detection.
* **Jupyter** — Lets you open and run interactive `.ipynb` notebooks directly inside VS Code (similar to Google Colab, running locally).
* **WSL** *(Windows users only)* — Allows VS Code on Windows to connect directly to your Ubuntu WSL terminal and use the Miniforge Conda Python installed inside WSL.

### Connect to WSL (Windows Users Only)

If you are on Windows, connect VS Code to your Ubuntu WSL environment before selecting your Python interpreter:

1. Click the blue remote indicator button (`><`) in the bottom-left corner of the VS Code window and choose **Connect to WSL** (or open your **Ubuntu** WSL terminal, navigate to a project folder, and run `code .`).
2. Confirm the bottom-left corner badge now reads **WSL: Ubuntu**.
3. Open the **Extensions** panel (`Ctrl+Shift+X`) and, if prompted next to the **Python** or **Jupyter** extensions, click **Install in WSL: Ubuntu**.

### Select Your Conda Python Interpreter

1. Open the Command Palette (`Ctrl+Shift+P` on Windows/Linux, or `Cmd+Shift+P` on macOS).
2. Type and select **Python: Select Interpreter**.
3. Choose the Conda `base` interpreter from your `miniforge3` installation (for example, `Python 3.x ('base': conda)`).

### Test Your Setup in VS Code

1. Open VS Code's integrated terminal using `` Ctrl+` `` (or **Terminal > New Terminal** from the top menu) and run:

    ```bash
    python --version
    ```

2. Create a new file named `test.py`, add the line below, and save it:

    ```python
    print("Hello from Python!")
    ```

3. Click the **Run Python File** (`▶`) button in the top-right corner of the editor to confirm it prints `Hello from Python!` in the terminal.

## 4. (Optional) Set Up GitHub Copilot for Code Suggestions

!!! info "Optional Step"
    GitHub Copilot is **not required** for the workshop. You can skip this section if you prefer not to use AI code suggestions.

**GitHub Copilot** provides inline AI code completions and chat assistance directly inside VS Code. It includes a free tier for any GitHub account, and verified university students, faculty, and researchers can apply for upgraded access through [GitHub Education](https://education.github.com/).

1. Create or sign in to a [GitHub](https://github.com/) account (if you have a university email, you can optionally apply for [GitHub Education](https://education.github.com/)).
2. In VS Code, click the **Copilot** icon in the top title bar (or search for and install **GitHub Copilot** from the **Extensions** sidebar) and click **Sign in to use Copilot**.
3. Follow the browser prompt to authorize VS Code with your GitHub account.
4. To test inline suggestions, type a Python comment such as `# Calculate the average of a list of numbers` in a `.py` file and pause briefly. Press `Tab` to accept a suggestion or `Esc` to dismiss it.

!!! tip "Pausing Suggestions While Learning"
    If inline suggestions feel distracting while practicing workshop exercises, click the **Copilot** icon in the bottom-right status bar of VS Code and select **Disable Completions** (globally or just for Python) to pause them temporarily.

!!! tip "Need Help?"
    If you have problems, please arrive early to the workshop so we can troubleshoot the installation.
