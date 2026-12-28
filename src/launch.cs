using System;
using System.IO;
using System.Windows.Forms;
using System.Diagnostics;
class Snow {
 [STAThread] static int Main(string[] args) {
  bool verify = args.Length==1 && args[0]=="--check";
  try {
   string file=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"雪渡-小樽漫游.html");
   if(!File.Exists(file)) throw new Exception("请将启动器与「雪渡-小樽漫游.html」放在同一文件夹。");
   foreach(string product in new string[]{@"Google\Chrome\Application\chrome.exe",@"Microsoft\Edge\Application\msedge.exe"})
    foreach(Environment.SpecialFolder root in new Environment.SpecialFolder[]{Environment.SpecialFolder.ProgramFiles,Environment.SpecialFolder.ProgramFilesX86,Environment.SpecialFolder.LocalApplicationData}) {
     string exe=Path.Combine(Environment.GetFolderPath(root),product);
     if(!File.Exists(exe))continue;
     if(!verify)Process.Start(new ProcessStartInfo(exe,"--app=\""+new Uri(file).AbsoluteUri+"\" --start-maximized"){UseShellExecute=false,WorkingDirectory=Path.GetDirectoryName(exe)});
     return 0;
    }
   throw new Exception("未找到 Chrome 或 Edge，请直接用桌面浏览器打开游戏 HTML。");
  }catch(Exception e){if(!verify)MessageBox.Show(e.Message,"雪渡",MessageBoxButtons.OK, MessageBoxIcon.Information);return 1;}
 }
}
