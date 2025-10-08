"use client";

import React from "react";
import { ConfigProvider, App as AntApp } from "antd";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "#1677ff",
              borderRadius: 8,
            },
          }}
        >
          <AntApp>{children}</AntApp>
        </ConfigProvider>
      </body>
    </html>
  );
}
