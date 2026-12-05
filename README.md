# Fire Chrome

Make Firefox look proper
## Find profile folder
under `about:support` click **Open Folder** in row **profile folder**

## set up symlink

use `ln` or `ln.exe` on windows

### (alternatively)Drop files

- drop `user.js` in this dir
- create **chrome** dir if it doesn't exist, drop both css into **chrome**

## Before and After

<table>
    <tr>
        <td width="50%">
            <p align="center"><strong>Default Firefox</strong></p>
            <img src="_doc/before.png" alt="Default Firefox">
        </td>
        <td width="50%">
            <p align="center"><strong>Fire Chrome</strong></p>
            <img src="_doc/after.png" alt="Fire Chrome">
        </td>
    </tr>
    <tr>
        <td width="30%">
            <p align="center"><strong>Default Firefox</strong></p>
            <img src="_doc/default_context.png" alt="Default Firefox">
        </td>
        <td width="70%">
            <p align="center"><strong>Fire Chrome</strong></p>
            <img src="_doc/fixed_context.png" alt="Fire Chrome">
        </td>
    </tr>
</table>

## macos
`userContent.css` has to be copied to the profile dir, symlink won't take effect. reasons unknown.

## author css
tested fixed in 161
`::selection` in *userContent* currently needs `cp` the file directly to the profile dir on all platforms

## more fix
[fix ff background staging that causes memory leak](https://gist.github.com/jw0785/acae3efc3ab54f42e523807411367b81)