@ECHO OFF
SET BINDIR=%~dp0
CD /D "%BINDIR%"
java -Xms1G -Xmx2G -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=150 -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:G1NewSizePercent=30 -XX:G1MaxNewSizePercent=40 -XX:G1HeapRegionSize=8M -XX:G1ReservePercent=20 -XX:G1HeapWastePercent=5 -XX:InitiatingHeapOccupancyPercent=15 -XX:G1MixedGCLiveThresholdPercent=90 -Dfile.encoding=UTF-8 -jar paper-1.20-17.jar nogui

 nohup /usr/lib/jvm/java-17-openjdk-amd64/bin/java  -Xmx2000M -Xms2000M -Dfile.encoding=UTF-8 -jar paper-1.20-17.jar nogui &
 nohup java -Xmx2000M -Xms2000M -Dfile.encoding=UTF-8 -jar paper-1.20-17.jar nogui &