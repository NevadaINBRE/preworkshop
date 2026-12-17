# Installing Conda (Miniforge)

We need a package manager to install bioinformatics programs and manage software environments. We use the **Miniforge** implementation of the Conda package manager. This only needs to be installed once per system.

!!! note "Windows Users"
    If you are on Windows, please install [WSL](wsl.md) first and run the Windows installation steps below inside your **Ubuntu** WSL terminal.

## Download and Install Miniforge

Navigate to the [Miniforge CONDA Releases](https://github.com/conda-forge/miniforge/releases) page.

Look at the newest available assets to download listed towards the top of the page. Depending on your system, you will need to choose different packages. The commands below are generalized, so be sure to type in or *tab-complete* the exact filename of the version you downloaded when running the bash commands.

=== "Windows"
    Download **Miniforge-VERSION-Linux-x86_64.sh** with the following command from within your **Ubuntu** WSL terminal.
    *(Yes, you are on a Windows computer downloading a Linux version of the installer. This is because you are installing it inside your Ubuntu WSL terminal.)*

    First, right-click on the appropriate release and choose **Copy Link**.
    Second, open up an **Ubuntu** WSL terminal and run the following command:

    ```bash
    wget PASTE_LINK_HERE
    ```

    This will download the shell script that installs Conda. Once downloaded, use `bash` to run the shell script and perform the installation:

    ```bash
    bash Miniforge-VERSION-Linux-x86_64.sh
    ```

    You will first need to review the license agreement. Use either the down arrow key or space bar to navigate to the bottom of the license agreement. Type **yes** to accept the agreement and start the installation process. Choose the installation location. The default location should be fine, so press **enter** here. Next, you will notice files being downloaded. Once complete, it will ask you if you would like it to perform initialization. Type **yes**.

    The Conda installation process should now be complete and bring you back to the command prompt (you should also see green text signifying it completed successfully). However, you will need to reload your environment to load the newly installed Conda configurations. The easiest way is to close the terminal window and open a new one by launching the **Ubuntu** program. You should now see `(base)` at the beginning of your command prompt. Alternatively, you can source your `.bashrc` configuration file:

    ```bash
    source ~/.bashrc
    ```

=== "macOS"
    * Download the arm64 installation **Miniforge-VERSION-MacOSX-arm64.sh** if you have a newer Mac with an Apple Silicon (M1, M2, M3, etc.) chipset.
    * Download the x86_64 installation **Miniforge-VERSION-MacOSX-x86_64.sh** if you have an older Intel-based chipset.

    First, right-click on the appropriate release and choose **Copy Link**.
    Second, open up the **Terminal** program and run the following command:

    ```bash
    curl -LO PASTE_LINK_HERE
    ```

    This will download the shell script that installs Conda. Once downloaded, use `bash` to run the shell script and perform the installation:

    ```bash
    bash Miniforge-VERSION-MacOSX-arm64.sh
    ```

    You will first need to review the license agreement. Use either the down arrow key or space bar to navigate to the bottom of the license agreement. Type **yes** to accept the agreement and start the installation process. Choose the installation location. The default location should be fine, so press **enter** here. Next, you will notice files being downloaded. Once complete, it will ask you if you would like it to perform initialization. Type **yes**.

    The Conda installation process should now be complete and bring you back to the command prompt (you should also see green text signifying it completed successfully). However, you will need to reload your environment to load the newly installed Conda configurations. The easiest way is to close the terminal window and open a new one by launching the **Terminal** program. You should now see `(base)` at the beginning of your command prompt. Alternatively, you can source your `.zshrc` configuration file:

    ```bash
    source ~/.zshrc
    ```

    We use `wget` to download data during various workshops, which isn't included on macOS. We suggest using Conda to install `wget` on your computer:

    ```bash
    conda install wget
    ```

=== "Linux"
    Download the x86_64 installation **Miniforge-VERSION-Linux-x86_64.sh**.

    First, right-click on the appropriate release and choose **Copy Link**.
    Second, open up the **Terminal** program and run the following command:

    ```bash
    wget PASTE_LINK_HERE
    ```

    This will download the shell script that installs Conda. Once downloaded, use `bash` to run the shell script and perform the installation:

    ```bash
    bash Miniforge-VERSION-Linux-x86_64.sh
    ```

    You will first need to review the license agreement. Use either the down arrow key or space bar to navigate to the bottom of the license agreement. Type **yes** to accept the agreement and start the installation process. Choose the installation location. The default location should be fine, so press **enter** here. Next, you will notice files being downloaded. Once complete, it will ask you if you would like it to perform initialization. Type **yes**.

    The Conda installation process should now be complete and bring you back to the command prompt (you should also see green text signifying it completed successfully). However, you will need to reload your environment to load the newly installed Conda configurations. The easiest way is to close the terminal window and open a new one by launching the **Terminal** program. You should now see `(base)` at the beginning of your command prompt. Alternatively, you can source your `.bashrc` configuration file:

    ```bash
    source ~/.bashrc
    ```

## Verify Your Installation

Once your terminal is reloaded and `(base)` appears in your prompt, run the following command to verify Conda is working:

```bash
conda --version
```

!!! tip "Need Help?"
    If you have problems, please arrive early to the workshop so we can troubleshoot the installation.
