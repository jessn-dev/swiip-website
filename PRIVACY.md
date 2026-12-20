---
title: Privacy Policy — SWIIP
---

# Privacy Policy — SWIIP

**Effective Date:** December 19, 2026  
**Developer:** Jessn Dev

---

## Overview

**SWIIP** is an offline-first Point of Sale application for iPad and iPhone (iPadOS and iOS 17 or later). On every plan, the shop owner signs in with an email account. On **Free**, the shop's sales, menu, and customers stay on the device. When the cash drawer is closed, Free sends only that day's sales total and number of sales to your account, so you can see it on the owner page from another device. No items, receipts, customers, or staff are sent. On **Grow** and **Prime**, the shop's records are also kept on SWIIP's servers so several devices can share them. We do not sell or share your data, and we do not track you.

## Data Collection

- **Owner account (every plan):** Your email address and a password. The password is handled by Google Firebase Authentication; SWIIP never sees it. We use your email to sign you in, confirm your address, reset your password, and link a plan you buy to your account.
- **Business records (every plan):** The name and business type of each business on your account, so you can sign in on another device and see your businesses.
- **Synced shop data (Grow and Prime only):** When you turn on sync, the shop's items, sales receipts (including discount holder names and ID numbers), settings, customers, stock, returns, expenses, suppliers, roles, and staff accounts are stored on SWIIP's servers so the shop's devices share them. Item photos are copied too, so every iPad of the shop shows them. Each device also sends its name and the last time it was online.
- **Staff accounts (Grow and Prime only):** The name, username, role, and permissions you give each person. A staff password is turned into a one-way hash on the device; the password itself is never sent. Staff have no email address in SWIIP and get no messages from us.
- **No tracking or analytics:** SWIIP does not collect usage analytics, crash telemetry, advertising identifiers, or location data, and contains no advertising or tracking SDKs.
- **Where it is stored:** SWIIP's servers are Google Firebase (Authentication, Cloud Firestore, Cloud Storage, Cloud Functions, and App Check), in Google's Singapore region (`asia-southeast1`). Google processes this data for SWIIP under its Firebase terms. App Check uses Apple's App Attest to confirm requests come from the real app.
- **Deleting your data:** In **Settings → SWIIP Account & Sync → Delete Account**, you can delete your account, every business on it, its staff accounts, and everything synced to the servers. The device you delete from is erased too and starts again from setup. Other devices keep their own copy until you delete the app from them. An account whose email was never confirmed can be deleted from the **Confirm your email** screen. If a paid plan ends, synced data is deleted 365 days after the plan ends, and your account returns to Free.

## Local On-Device Storage

On every plan, all application data—including menu items, prices, optional menu item photos, your business logo, store details, sales receipts (including the name and ID number of a senior citizen, PWD, or other discount holder, and delivery app order numbers), settings, and the records kept by your business-type tabs (tables, open checks and tabs, kitchen and bar tickets, pickups, customer names, phone numbers, email addresses, loyalty points and store credit, stock counts, cash drawer counts, and returns)—is stored on your device using Apple's local **SwiftData** storage. On Free, it never leaves the device, except each closed day's sales total and number of sales. On Grow and Prime with sync turned on, a copy is kept on SWIIP's servers as described above.

- **Menu Photos and Spreadsheets:** If you import items from a spreadsheet or a photo of a menu, the file is read on the device. Menu photos are read with Apple's on-device text recognition; nothing is uploaded.
- **Subscriptions:** Grow and Prime are bought through Apple's App Store. Apple handles payment; SWIIP never sees your card or Apple Account details. The app sends Apple's signed record of the purchase to SWIIP's servers to link the plan to your account.
- **Feature Requests:** If you send a feature request from **Settings** (Prime), it opens your own email app with the request filled in; nothing is sent unless you send that email. It contains the text you write, your business type, and your plan, and no sales or customer data.

- **Backups:** If you manually export a `.csv` backup from **Settings** (protected by your Manager PIN when enabled), the file is generated locally and saved only where you choose via the Files picker. You can give the backup a password: SWIIP then encrypts it on the device (AES-256-GCM), saves it as a `.swiipbak` file, and refuses to restore it if the file was changed. SWIIP never stores or sends that password and cannot recover it. Manager PIN credentials stay exclusively on-device and are never included in exported backups.
- **Clipboard:** If you manually tap **Copy Text** on a receipt, the text is placed on the local device clipboard only (`localOnly`) and automatically expires after 2 minutes.

## Device Permissions

SWIIP requests device permissions only when you use the corresponding local hardware feature:

- **Bluetooth (`NSBluetoothAlwaysUsageDescription`):** Used strictly to discover and print 58mm/80mm ESC/POS receipts to nearby Bluetooth thermal receipt printers.
- **Local Network (`NSLocalNetworkUsageDescription`):** Used strictly to send ESC/POS receipts to thermal receipt printers on your private local Wi-Fi/LAN network (public internet addresses are blocked).
- **Camera (`NSCameraUsageDescription`) & Photo Library:** Optional; used only if you choose to photograph or attach images to items, upload a business logo, or photograph a menu to import its items. Images stay on the device; on Grow and Prime with sync turned on, item photos are also copied to SWIIP's servers as described above. Menu photos are never uploaded.

## Children's Privacy

SWIIP is a business point-of-sale tool and does not knowingly collect data from anyone, including children under 13.

## Changes to This Policy

If this policy is updated in the future, the revised version and effective date will be posted on this page.

## Contact

For questions about this Privacy Policy, email the developer at [jessengolab.dev@gmail.com](mailto:jessengolab.dev@gmail.com).
