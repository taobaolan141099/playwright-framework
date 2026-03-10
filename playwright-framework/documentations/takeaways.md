# Playwright Advanced Takeaways
## 1. Page Object Model (POM) Nâng cao & Custom Fixtures
### POM nâng cao là gì?
Trong Playwright, khi dự án có nhiều Page Object, nếu mỗi bài test đều phải khởi tạo thủ công:

``` ts
const loginPage = new LoginPage(page);
```
thì code sẽ: 
- dài dòng 
- lặp lại nhiều lần 
- khó bảo trì

Giải pháp: **Custom Fixtures**.

### Custom Fixtures là gì?
Fixtures giúp biến các Page Object thành các dependency có sẵn trong môi trường test.

Lợi ích: 
- Không cần khởi tạo Page Object trong mỗi test 
- Code test gọn hơn 
- Dễ tái sử dụng

### Ví dụ sử dụng Custom Fixture

Thay vì:
``` ts
test('Login test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.fillCredentials('admin', 'password');
});
```

Có thể viết:
``` ts
test('Login với Custom Fixture', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.fillCredentials('admin', 'password');
});
```

## 2. Visual Testing (Kiểm thử bằng hình ảnh)
### Visual Testing là gì?
Visual Testing kiểm tra giao diện bằng cách so sánh ảnh chụp màn hình hiện tại với ảnh chuẩn (**Baseline**).

Mục tiêu: 
- Phát hiện lỗi UI 
- Phát hiện layout bị lệch 
- Phát hiện element bị mất

### Cách hoạt động
1.  Playwright chụp screenshot hiện tại (Actual)
2.  So sánh với screenshot chuẩn (Baseline)
3.  So sánh từng pixel
4.  Nếu sai lệch vượt ngưỡng cho phép → test fail

### Ví dụ
``` ts
await expect(page).toHaveScreenshot('dashboard.png');
```

## 3. Global Setup & Teardown
### Khái niệm
Global Setup và Global Teardown giúp quản lý vòng đời của toàn bộ test suite.
### Global Setup
Chạy **1 lần trước khi tất cả test bắt đầu**.

Mục đích: 
- Login và lưu token/cookie 
- Tạo storage state 
- Khởi tạo database 
- Thiết lập biến môi trường
Ví dụ log:

    From global setup - initialize project

### Global Teardown
Chạy **1 lần sau khi tất cả test hoàn thành**.

Mục đích: 
- Xóa dữ liệu test 
- Đóng server 
- Gửi báo cáo test 
- Giải phóng tài nguyên

Ví dụ log:
    From global teardown - removing resources

### So sánh
  Đặc điểm      Global Setup          Global Teardown
  ------------- --------------------- --------------------
  Thời điểm     Trước tất cả test     Sau tất cả test
  Số lần chạy   1 lần                 1 lần
  Mục đích      Chuẩn bị môi trường   Dọn dẹp tài nguyên

## 4. Folder Design & Documentation
### Cấu trúc thư mục Playwright
    project-root
    │
    ├── tests/
    │   ├── login.spec.ts
    │   └── todo.spec.ts
    │
    ├── pages/
    │   ├── login.page.ts
    │   └── dashboard.page.ts
    │
    ├── fixtures/
    │   └── custom-fixtures.ts
    │
    ├── utils/
    │   ├── api-helper.ts
    │   └── data-generator.ts
    │
    ├── test-results/
    │
    ├── playwright.config.ts
    └── README.md

### Ý nghĩa từng folder
  Folder         Mục đích
  -------------- ---------------------------
  tests          Chứa test cases
  pages          Page Object classes
  fixtures       Custom fixtures
  utils          Helper functions
  test-results   Screenshot, video, report

------------------------------------------------------------------------

## Documentation -- README.md
### setup
``` bash
npm install
```

### run test
``` bash
npx playwright test
```

### run file test:
``` bash
npx playwright test tests/login.spec.ts
```

### report
``` bash
npx playwright show-report
```

## Best Practices
-   Viết test đơn giản, dễ đọc
-   Tách logic test và logic page
-   Sử dụng fixtures để tái sử dụng code
-   Tổ chức folder rõ ràng
-   Viết README để người khác dễ hiểu project
