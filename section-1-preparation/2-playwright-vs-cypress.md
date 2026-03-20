## Bài 2: Playwright vs Cypress

Trong bài học này, tôi muốn nói về sự so sánh giữa **Playwright** và **Cypress**.

Hai framework này hiện đều rất mạnh mẽ và rất phổ biến. Nhìn chung, bạn sẽ không thể chọn sai nếu quyết định dùng **Playwright** hoặc **Cypress**.

Tuy vậy, vẫn có một số **ưu điểm và nhược điểm** khác nhau giữa hai framework, và tôi sẽ làm rõ một số điểm trong trường hợp bạn đang phân vân nên chọn **Cypress** hay **Playwright**.

## Playwright: ưu điểm so với Cypress

Trước hết, **Playwright nhìn chung chạy nhanh hơn một chút**. Cypress cũng là framework nhanh, nhưng Playwright thường thực thi test nhanh hơn.

Nếu bạn có một dự án lớn với nhiều test, thì lợi ích về tốc độ chạy sẽ thể hiện rõ hơn.

Ngoài ra, Playwright hỗ trợ **nhiều ngôn ngữ**: JavaScript, TypeScript, Python, Java và C#.

Ngôn ngữ mặc định của Playwright là **TypeScript** và tài liệu Playwright cũng được viết bằng TypeScript. Nếu bạn thấy thoải mái hơn với các ngôn ngữ khác như Java hoặc C#, bạn vẫn có thể dùng chúng.

Trong khi đó, **Cypress chỉ hỗ trợ TypeScript hoặc JavaScript**.

Playwright còn hỗ trợ **chạy song song miễn phí** (out of the box). Cypress cũng có khả năng chạy song song, nhưng để bật tính năng này bạn cần một dashboard dịch vụ (thường là trả phí) hoặc dùng một plugin mã nguồn mở trên GitHub.

Về hiệu quả, **chạy song song của Playwright nhỉnh hơn** một chút: trong Playwright, bạn có thể chạy song song trong **cùng một spec file**.

Ví dụ: bạn có 2 spec file, mỗi file có 50 test.

- Với Playwright, bạn có thể chia và chạy được trong nhiều thread song song hơn (ví dụ 10 thread).
- Với Cypress, bạn chỉ chạy song song theo mức spec file (ví dụ chỉ 2 thread vì có 2 spec file).

Điều này cũng giúp thời gian thực thi test nhanh hơn một chút.

Playwright xử lý tốt các tình huống có **nhiều tab**. Nếu ứng dụng của bạn có luồng: bấm click thì mở tab mới, và bạn cần chuyển sang tab đó để thực hiện thao tác khác, Playwright làm việc tốt với trường hợp này.

Trong khi đó, Cypress không làm tốt các tình huống như vậy do khác biệt về kiến trúc.

Playwright cũng làm việc tốt với **iframe** hơn. Khi bạn cần chuyển qua chuyển lại giữa các iframe, Playwright cho trải nghiệm liền mạch.

Cypress vẫn làm được với iframe, nhưng đôi lúc không mượt bằng Playwright.

Nếu bạn đang chuyển từ **Selenium** sang Playwright, bạn sẽ thấy dễ làm quen hơn vì cú pháp quản lý locator và cách chạy luồng (mang tính “đồng bộ”) khá giống những gì bạn đã quen trong Selenium.

Ngoài ra, Playwright hỗ trợ **XPath out of the box**. Nếu bạn quen với XPath selectors, bạn dùng ngay được trong Playwright.

Trong Cypress, nếu bạn muốn dùng XPath, bạn sẽ cần cài thêm plugin. Và lưu ý thêm: dùng XPath trong Playwright được xem là không phải thực hành tốt, và chúng ta sẽ nói kỹ trong lớp học này.

## Cypress: ưu điểm so với Playwright

Bây giờ đến một vài ưu điểm của **Cypress**.

Thứ nhất, Cypress cho trải nghiệm **viết kịch bản nhanh hơn**. Thiết kế của Cypress giúp “che” các phần nhiễu và những thứ mà người viết code không cần nhìn thấy.

Vì vậy, nhìn chung bạn cần viết **ít dòng code hơn** để tự động hóa cùng một kịch bản. Kết quả là việc viết nhanh hơn và bảo trì cũng dễ hơn.

Thứ hai, Cypress có cơ chế tự động hóa **rõ ràng và trực quan hơn**.

Playwright cũng rất mạnh ở auto-waiting (tự chờ để element hiển thị, có thể click, v.v.), nhưng Cypress làm điều này **mượt và liền mạch hơn**, khiến test thường ổn định hơn.

Thứ ba, Cypress có **documentation rất tốt**. Nếu bạn có câu hỏi về cách dùng framework, bạn không cần phải đi StackOverflow hay dùng ChatGPT; chỉ cần đọc tài liệu Cypress là sẽ có ví dụ, đoạn code mẫu, giải thích theo từng use case, cách dùng các method và cách tiếp cận cụ thể (có cả ví dụ trên GitHub nếu cần).

Điều này đặc biệt phù hợp với những người không ngại đọc documentation để học framework.

Thứ tư, Cypress có **test runner tốt**, cho phép bạn xem lại “theo thời gian” và phân tích từng bước mà test đã chạy.

Playwright cũng có UI runner (được thêm khá gần đây) và nó tương tự runner của Cypress, nhưng theo quan điểm của tôi, cách triển khai của Cypress tốt hơn.

Một điểm khác nữa là **dashboard service**. Đây là dịch vụ trả phí, online, cung cấp:

- Khả năng chạy song song
- Reporting và lịch sử thực thi test rất tốt

Dashboard lưu lại lịch sử các lần chạy test, kèm screenshot, video và nhiều thông tin khác. Nếu công ty bạn sẵn sàng đầu tư cho dashboard service, thì đây là một lợi ích rất hữu ích mà Playwright không có sẵn theo cách tương tự.

## Kết luận

Tóm lại, đây là những khác biệt cốt lõi giữa **Playwright** và **Cypress**.

Xin nhắc lại: cả hai framework đều rất mạnh mẽ. Bạn sẽ không chọn sai nếu chọn một trong hai, vì chúng chỉ khác nhau về kiến trúc và một số khả năng.

Dù bạn chọn Playwright hay Cypress, bạn vẫn có thể tự động hóa bất kỳ ứng dụng nào bằng một trong hai framework này.

Cảm ơn các bạn, và hẹn gặp lại ở bài học tiếp theo.

