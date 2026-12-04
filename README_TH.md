# iOS IPA Builder — คู่มือใช้งานผ่าน iPhone

ชุดเริ่มต้นสำหรับนำเว็บ HTML/CSS/JS ไปบรรจุเป็นแอป iOS ด้วย Capacitor และ Build เป็นไฟล์ `.ipa` บน Cloud Mac ของ Codemagic

## สิ่งที่ต้องมี

1. บัญชี GitHub สำหรับเก็บ Source Code
2. บัญชี Codemagic สำหรับเชื่อม GitHub และรัน Build
3. Apple Developer Program membership แบบชำระเงิน สำหรับสร้าง Signing และ IPA ที่ติดตั้ง/แจกจ่ายได้ตามช่องทางที่เลือก
4. App Store Connect API key และสิทธิ์ที่เหมาะสม เพื่อให้ Codemagic จัดการ signing อัตโนมัติ

> การ Build แบบไม่เซ็นอาจใช้ตรวจสอบการคอมไพล์ได้ แต่ไฟล์ IPA ที่จะติดตั้งบน iPhone จริงต้องมีลายเซ็นและ provisioning ที่ถูกต้อง การมี Apple ID ฟรีอย่างเดียวไม่เท่ากับการมี distribution signing

## A. อัปโหลดโปรเจกต์จาก iPhone

1. ดาวน์โหลด ZIP นี้และแตกไฟล์ในแอป Files
2. เปิด GitHub ใน Safari แล้วสร้าง Repository ใหม่ ตั้งชื่อ `ios-ipa-builder`
3. อัปโหลดไฟล์และโฟลเดอร์ทั้งหมดจาก ZIP เข้า Repository ที่ branch `main`
4. ตรวจสอบว่า `codemagic.yaml` อยู่ที่ root ของ Repository

## B. ตั้งค่า Apple Signing

1. สมัคร/ตรวจสอบ Apple Developer Program ที่ https://developer.apple.com/programs/
2. เปิด App Store Connect: https://appstoreconnect.apple.com/
3. ไปที่ Users and Access → Integrations → App Store Connect API แล้วสร้าง API key
4. เก็บไฟล์ `.p8`, Key ID และ Issuer ID ไว้เป็นความลับ ห้าม commit ลง GitHub หรือส่งในแชต
5. ใน Codemagic เปิด Team integrations → App Store Connect แล้วเพิ่ม API key โดยตั้งชื่อ integration ให้ตรงกับ `AppStoreConnect` ใน YAML
6. ใน Apple Developer portal ตรวจสอบ Bundle ID `com.kindmops.ipaapp` ให้ตรงกับ `capacitor.config.json` และ `codemagic.yaml`

## C. เชื่อม Codemagic และ Build

1. เปิด https://codemagic.io/ ผ่าน Safari และลงชื่อเข้าใช้
2. เพิ่มแอปจาก GitHub Repository `ios-ipa-builder`
3. เลือกการตั้งค่าแบบ codemagic.yaml
4. ตรวจสอบว่า Codemagic อ่าน workflow ชื่อ `iOS IPA - Capacitor`
5. กด Start new build และเลือก workflow `ios-ipa`
6. รอให้ขั้นตอน Install → Build web assets → Generate iOS project → Sync → Signing → Build IPA ผ่านครบ
7. เปิด Build ที่สำเร็จ แล้วดาวน์โหลด artifact `.ipa`

## D. ติดตั้ง IPA

- Workflow นี้ตั้งค่า `ad_hoc` เพื่อเป้าหมายติดตั้งบน iPhone ที่ลงทะเบียน UDID ไว้ใน Apple Developer account แล้ว
- เพิ่ม UDID ของ iPhone ใน Apple Developer → Certificates, Identifiers & Profiles → Devices และตรวจสอบว่า provisioning profile ที่ Codemagic สร้าง/เลือกครอบคลุมอุปกรณ์นั้น
- ดาวน์โหลด IPA แล้วใช้ช่องทางติดตั้ง Ad Hoc/OTA ที่รองรับ (ต้องมี manifest และ HTTPS hosting หากติดตั้งผ่านเว็บ) หรือใช้เครื่องมือจัดการอุปกรณ์ที่รองรับ
- หากต้องการแจกจ่ายผ่าน TestFlight ให้เปลี่ยน `distribution_type` เป็น `app_store` และตั้งค่า publishing ไป App Store Connect แทน

## E. แก้ไขแอป

- หน้าเว็บ: `public/index.html`
- รูปแบบ: `public/style.css`
- JavaScript: `public/app.js`
- ชื่อแอปและ Bundle ID: `capacitor.config.json`
- Workflow Build: `codemagic.yaml`

ทุกครั้งที่แก้ไฟล์ ให้ commit/push เข้า branch `main` แล้วสั่ง Build ใหม่ใน Codemagic

## สำคัญก่อน Build จริง

ค่าเริ่มต้น Bundle ID คือ `com.kindmops.ipaapp` และชื่อแอปคือ `My iOS App` เปลี่ยนเป็น Bundle ID ที่คุณเป็นเจ้าของและไม่ซ้ำก่อนทำ signing จริง หากเปลี่ยน Bundle ID ต้องแก้ให้ตรงกันทั้ง `capacitor.config.json` และ `codemagic.yaml`

ห้ามใส่รหัสผ่าน, private key, `.p12`, `.mobileprovision` หรือ API key ลงใน Repository สาธารณะ
