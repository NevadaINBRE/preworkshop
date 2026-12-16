# Installing WSL (Windows Subsystem for Linux)

!!! note "Windows Users Only"
    This guide is for **Windows users only**. macOS and Linux computers already include a Unix-compatible Terminal application.

Install WSL on your computer following Microsoft's official instructions [here](https://learn.microsoft.com/en-us/windows/wsl/install).

## Installation Steps

1. Launch **PowerShell** and run the following command:

    ```powershell
    wsl --install
    ```

2. This will download and install the default Linux distribution, **Ubuntu**.
3. Once setup finishes, you will be prompted to create a Linux **username** (the default is okay) and a Linux **password** (this can be the same as your Windows login password).
4. Once complete, you will be placed in your Ubuntu Linux terminal.

## Verify Your Installation

To test your setup, close the PowerShell/terminal window, open the Windows **Start** search bar, and type **Ubuntu**. Launch the **Ubuntu** application to open a Terminal window in your WSL Linux installation.

!!! tip "Need Help?"
    If you have problems, please arrive early to the workshop so we can troubleshoot the installation.
