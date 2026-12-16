# Installing R and RStudio

The workshop will be an introduction to R; please arrive with a fully charged laptop and R/RStudio installed. If you do not already have these installed, the instructions are below. If you have read through this page, followed the instructions, and still have questions or issues, please show up 30 minutes early to the workshop so we can help.

If you already have R installed, great! Check the version by typing `version` in the R or RStudio console. It will tell you the version of R you have installed on your system. If the version is **4.5.0 or newer**, then you're good to go (but make sure RStudio is also installed and/or updated). If it's earlier than 4.5.0, you need to update to the latest version.

!!! warning "Older computers"
    If you have an older computer, you can only install the version of R that will work with the RStudio you have. See the screenshot below. You only need to download/install this from CRAN; RStudio will default to using the most recent version installed.

![RStudio and R version compatibility for older computers](images/r_older_computer_versions.png)

## Installing R

1. Go to the official R website, [https://cran.r-project.org/](https://cran.r-project.org/). The website should look something like this:

    ![CRAN homepage](images/r_cran_homepage.png)

2. Click on the appropriate **Download R for ...** link, according to your operating system. It is most likely that you'll use **Download R for macOS** or **Download R for Windows**.

    !!! warning "Older computers"
        If you have an older computer, check which version of R is compatible with your computer (see the screenshot above) before installing R. Install the compatible or an older version of R.

=== "macOS"
    On the **Download R for macOS** page, click the most recent `.pkg` file for your Mac version. This might be `R-4.5.2-arm64.pkg` for M1/M2 Macs or `R-4.5.2-x86_64.pkg` for Intel Macs.

    1. If you're not sure which you have, click the Apple menu on your laptop and choose **About This Mac** to check whether your Mac has an "Intel" or "Apple M1/M2/M3" processor.
    2. When the appropriate `.pkg` file finishes downloading, double-click it to open and follow the installation steps.
    3. Enter your computer's login password if you are prompted to do so during the installation process. If you see a message saying *"R can't be opened because Apple cannot check it for malicious software"*, go to the Apple menu > **System Preferences** > **Security & Privacy** > **General**. You will see a message that says *"R.pkg was blocked from use because it is not from an identified developer."* Click **Open Anyway** and then **Open** on the new popup window. The R installer should now complete normally.

=== "Windows"
    Click **base**, then click the link near the top to download the current version of R for Windows. This will say something like: *Download R-4.5.2 for Windows*.

    1. If you have an older version of Windows (8 or earlier), follow the instructions on the page to install UCRT. Most users will be on Windows 10 or later and will not need to do this.
    2. When the `.exe` file finishes downloading, double-click it to open the R Setup Wizard. Just keep clicking **Next** to follow the installation steps. You may see a message that says *"Do you want to allow this app to make changes?"*; click **Yes**.
    3. If you see a message that starts with *"Windows protected your PC"*, click **More info** and then **Run anyway**.
    4. Unless it doesn't install otherwise, do **not** "Run as administrator"; it makes installing packages more difficult later.

=== "Linux"
    If you're using Linux, you probably already know how to install a package. Email us if you have any questions, though. It is fine to either use the CRAN version or the version in your package repository.

## Installing RStudio

RStudio is an IDE (Integrated Development Environment) for R. It's a user-friendly interface that allows you to write and run R code.

1. To install RStudio, go to [https://posit.co/download/rstudio-desktop/](https://posit.co/download/rstudio-desktop/). You should have already installed R, so go ahead and click the download link on the right (see the screenshot below). This should reflect your operating system.

    ![RStudio download page](images/rstudio_download_page.png)

2. Open the downloaded file and follow all the prompts. Use the tips in the [Installing R](#installing-r) section above if there are any permissions or security issues during the installation.
3. When the installation finishes, you should now be able to open RStudio.

??? info "No administrator privileges on your device?"
    If you do not have administrator privileges, do the following to install RStudio:

    1. Go to [https://posit.co/download/rstudio-desktop/](https://posit.co/download/rstudio-desktop/) and scroll down to **Zip/Tarballs**. Download the correct version for your operating system. It will end in `.zip` or `.tar.gz`.
    2. Extract/unzip the downloaded file to a folder named `RStudio` in your user directory (for Windows, this would be `C:/Users/<your user name>/RStudio`). You'll need to make this folder.
    3. Make a second folder in your Documents folder for where packages will install (e.g. `C:/Users/<your user name>/Documents/R_libraries`). Because RStudio doesn't have admin access, it won't be able to install packages to the default privileged location where system-wide packages get installed. Instead, all packages will need to be installed to the folder you just made.
    4. Open RStudio. In the console (the lower left section in RStudio), enter the following commands (hit enter between each command):

        ```r
        .libPaths("C:/Users/<your user name>/Documents/R_libraries")
        install.packages("usethis")
        usethis::edit_r_profile()
        ```

        You will see a link to where your `.Rprofile` file is located and your `.Rprofile` will pop up in RStudio. Add the following line to the `.Rprofile` to set the location R will install packages to (change the directory in the command to the folder you just made):

        ```r
        .libPaths(c("C:/Users/<your user name>/Documents/R_libraries", .libPaths()))
        ```

    5. Save and close the file. Close RStudio.
    6. You should now be able to open `RStudio.exe` from within the RStudio download location folder and install packages. These packages should install to the folder you set `.libPaths()` to. Note that updating to a new version of R in the future will also require you to reinstall all of your packages (or copy the package files between folders).

## Testing the setup

Now that both R and RStudio have been installed, make sure everything works properly.

1. Open RStudio. You will see something like the screenshot below. The left side includes a user input section named **Console**. If you have an R notebook or code already open, the console will default to being in the lower left corner.

    ![RStudio console](images/rstudio_console.png)

2. In the console, type `version` and hit **Enter**. You should see something like the output below, with slight differences depending on your operating system.

    ![Output of the version command](images/rstudio_version_output.png)

## Installing R packages

Now that you have R and RStudio successfully installed and working, it's time to install the packages you'll be using in the workshop. In the RStudio console, type the following to install the **tidyverse**, **here**, **readxl**, **rstatix**, and **ggpubr** packages:

```r
install.packages(c("tidyverse","here","readxl","rstatix","ggpubr"))
```

* **tidyverse** contains a variety of useful packages for handling data in "tidy" format, which we'll touch on during the workshop. These packages include **dplyr**, **ggplot2**, and **tidyr**, among others.
* **here** is a package that simplifies setting the working directory you will use for loading and saving your data/code.
* **readxl** allows reading in of Excel files.
* **rstatix** contains tools for statistical analysis that are compatible with tidyverse (specifically, piping).
* **ggpubr** extends ggplot2 for generating nice, publication-ready plots.
