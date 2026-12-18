---
title: Privacy Policy — SWIIP
---

# Privacy Policy — SWIIP

**Effective Date:** December 13, 2026  
**Developer:** Jessn Dev

---

## Overview

**SWIIP** is an offline-first, local-only Point of Sale application for iPad and iPhone (iPadOS and iOS 17 or later). We respect your privacy and do **not** collect, transmit, sell, or share any personal or business data.

## Data Collection

- **No Data Collected:** SWIIP does not collect personal information, usage analytics, crash telemetry, advertising identifiers, or location data.
- **No External Servers or Third-Party SDKs:** The app contains zero third-party analytics, tracking, or advertising SDKs and never communicates with external cloud servers. The only exception is Apple's App Store, which the app asks about subscription plans.

## Local On-Device Storage

All application data—including menu items, prices, optional menu item photos, your business logo, store details, sales receipts (including the name and ID number of a senior citizen, PWD, or other discount holder, and delivery app order numbers), settings, and the records kept by your business-type tabs (tables, open checks and tabs, kitchen and bar tickets, pickups, customer names, phone numbers, email addresses, loyalty points and store credit, stock counts, cash drawer counts, and returns)—is stored exclusively on your device using Apple's local **SwiftData** storage.

- **Menu Photos and Spreadsheets:** If you import items from a spreadsheet or a photo of a menu, the file is read on the device. Menu photos are read with Apple's on-device text recognition; nothing is uploaded.
- **Subscriptions:** Grow and Prime are bought through Apple's App Store. Apple handles payment; SWIIP never sees your card or Apple Account details. The app only asks the App Store which plan is active on this device.
- **Feature Requests:** If you send a feature request from **Settings**, it opens your own email app with the request filled in; nothing is sent unless you send that email. It contains the text you write, your business type, and your plan, and no sales or customer data.

- **Backups:** If you manually export a `.csv` backup from **Settings** (protected by your Manager PIN when enabled), the file is generated locally and saved only where you choose via the Files picker. Manager PIN credentials stay exclusively on-device and are never included in exported backups.
- **Clipboard:** If you manually tap **Copy Text** on a receipt, the text is placed on the local device clipboard only (`localOnly`) and automatically expires after 2 minutes.

## Device Permissions

SWIIP requests device permissions only when you use the corresponding local hardware feature:

- **Bluetooth (`NSBluetoothAlwaysUsageDescription`):** Used strictly to discover and print 58mm/80mm ESC/POS receipts to nearby Bluetooth thermal receipt printers.
- **Local Network (`NSLocalNetworkUsageDescription`):** Used strictly to send ESC/POS receipts to thermal receipt printers on your private local Wi-Fi/LAN network (public internet addresses are blocked).
- **Camera (`NSCameraUsageDescription`) & Photo Library:** Optional; used only if you choose to photograph or attach images to items, upload a business logo, or photograph a menu to import its items. Images remain stored locally on the device.

## Children's Privacy

SWIIP is a business point-of-sale tool and does not knowingly collect data from anyone, including children under 13.

## Changes to This Policy

If this policy is updated in the future, the revised version and effective date will be posted on this page.

## Contact

For questions about this Privacy Policy, please contact the repository owner via [github.com/jessn-dev/POS](https://github.com/jessn-dev/POS).
