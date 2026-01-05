import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Code2 } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Clean, Professional Interface
 * - Minimalist layout with clear information hierarchy
 * - Direct access to scripts with clear download options
 * - Professional typography and spacing
 */

interface Script {
  name: string;
  description: string;
  path: string;
  size: string;
}

const scripts: Script[] = [
  {
    name: "TLS-LEGACY.js",
    description: "Legacy TLS implementation script with advanced features",
    path: "/scripts/TLS-LEGACY.js",
    size: "128 KB",
  },
  {
    name: "TLS-SUPERV2.js",
    description: "Enhanced TLS SUPER v2 with optimized performance",
    path: "/scripts/TLS-SUPERV2.js",
    size: "47 KB",
  },
  {
    name: "bypass.js",
    description: "Bypass utility script for network operations",
    path: "/scripts/bypass.js",
    size: "24 KB",
  },
  {
    name: "http2.js",
    description: "HTTP/2 protocol implementation and utilities",
    path: "/scripts/http2.js",
    size: "24 KB",
  },
];

export default function Home() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (path: string) => {
    navigator.clipboard.writeText(`${window.location.origin}${path}`);
    setCopied(path);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleDownload = (path: string, name: string) => {
    const link = document.createElement("a");
    link.href = path;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 sticky top-0 z-50">
        <div className="container py-6">
          <div className="flex items-center gap-3 mb-2">
            <Code2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Railway Scripts
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400">
            Access and manage your JavaScript utility scripts
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {scripts.map((script) => (
            <Card
              key={script.path}
              className="hover:shadow-lg transition-shadow duration-300 border-slate-200 dark:border-slate-800"
            >
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-slate-900 dark:text-white">
                  {script.name}
                </CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-400">
                  {script.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    <span className="font-medium">Size:</span> {script.size}
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleDownload(script.path, script.name)}
                      className="gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopy(script.path)}
                      className="gap-2"
                    >
                      {copied === script.path ? "Copied!" : "Copy URL"}
                    </Button>
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                    <a
                      href={script.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 dark:text-blue-400 hover:underline break-all"
                    >
                      {script.path}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <Card className="mt-12 border-slate-200 dark:border-slate-800 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900">
          <CardHeader>
            <CardTitle className="text-slate-900 dark:text-white">
              About These Scripts
            </CardTitle>
          </CardHeader>
          <CardContent className="text-slate-700 dark:text-slate-300 space-y-3">
            <p>
              This application provides centralized access to your JavaScript utility scripts.
              All scripts are available for download or direct access via their public URLs.
            </p>
            <p>
              Each script can be downloaded individually or accessed directly through the provided
              links. The application is hosted on Railway for reliable, scalable deployment.
            </p>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-16">
        <div className="container py-8 text-center text-slate-600 dark:text-slate-400">
          <p>Railway Scripts Application • Hosted on Railway</p>
        </div>
      </footer>
    </div>
  );
}
