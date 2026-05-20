# 📘 Bài Tập 1: Basic Artifacts - Upload và Download

**Mức độ:** Dễ
**Thời gian:** 30-45 phút

---

## 🎯 Mục Tiêu

Tạo CI workflow với 2 jobs:
1. **Build job**: Build Next.js app, upload `.next/` folder
2. **Test job**: Download `.next/`, verify build output

---

## 📋 Requirements

### Build Job

- [x] Checkout code
- [ ] Setup Node.js 20 với npm cache
- [ ] Install dependencies với `npm ci`
- [ ] Build Next.js app: `npm run build`
- [ ] **TODO:** Upload `.next/` folder as artifact
  - Name: `nextjs-build`
  - Path: `.next/`
  - Retention: 7 days

### Test Job

- [x] Checkout code
- [ ] Setup Node.js 20
- [ ] Install dependencies
- [ ] **TODO:** Download artifact `nextjs-build`
  - Extract vào `.next/` folder
- [ ] Verify files exist: `ls -la .next/`
- [ ] Run tests: `npm test`

### Job Dependencies

- [ ] **TODO:** Test job phải chạy SAU build job
  - Hint: Dùng `needs: build`

---

## 🧪 Test Local

```bash
# 1. Install dependencies
npm install

# 2. Build app
npm run build

# 3. Verify .next/ folder
ls -la .next/

# 4. Run tests
npm test
```

**Expected output:**
```
✓ Build output exists
✓ Build has required files
```

---

## 🚀 Deploy lên GitHub

```bash
# 1. Tạo repo
gh repo create bai1-artifacts --public --source=. --remote=origin

# 2. Push code
git add .
git commit -m "feat: add basic artifacts exercise"
git push -u origin main

# 3. Watch workflow
gh run watch
```

---

## ✅ Verification

Workflow pass khi:

1. ✅ Build job complete without errors
2. ✅ Artifact "nextjs-build" xuất hiện trong Actions tab
3. ✅ Test job downloads artifact successfully
4. ✅ Tests pass: `.next/` folder có đúng structure
5. ✅ Toàn bộ workflow màu xanh

---

## 🐛 Troubleshooting

### Lỗi: "npm ci requires package-lock.json"

**Fix:**
```bash
npm install
git add package-lock.json
git commit -m "chore: add package-lock.json"
git push
```

### Lỗi: Test job chạy trước build job

**Fix:** Add `needs: build` vào test job

### Lỗi: Artifact not found

**Check:**
- Artifact name match exactly (case-sensitive)
- Build job completed successfully
- Upload step ran without errors

---

## 💡 Hints

<details>
<summary>Click để xem gợi ý về upload artifact</summary>

```yaml
- uses: actions/upload-artifact@v4
  with:
    name: ???            # TODO: Điền tên artifact
    path: ???            # TODO: Điền path to .next/
    retention-days: ???  # TODO: Điền số ngày
```

</details>

<details>
<summary>Click để xem gợi ý về download artifact</summary>

```yaml
- uses: actions/download-artifact@v4
  with:
    name: ???            # TODO: Điền tên artifact (phải match upload)
    path: ???            # TODO: Điền target folder
```

</details>

---

## 📚 Tham Khảo

- Cheatsheet: `../../cheatsheet-day41.md`
- Lesson: `../../lesson-day41.md` (Section: Hướng Dẫn Từng Bước)
- Docs: https://github.com/actions/upload-artifact
