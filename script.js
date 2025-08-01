// Chờ cho toàn bộ nội dung HTML được tải xong rồi mới chạy code JavaScript
document.addEventListener('DOMContentLoaded', function() {

    // Đây là dữ liệu giả, sau này sẽ được lấy từ cơ sở dữ liệu Firestore [cite: 18]
    const athletes = [
        { id: 1, name: 'Nguyễn Văn A' },
        { id: 2, name: 'Trần Thị B' },
        { id: 3, name: 'Lê Văn C' }
    ];

    // Lấy phần tử danh sách VĐV từ file HTML
    const athleteListElement = document.getElementById('athlete-list');

    // Dùng vòng lặp để hiển thị tên từng VĐV ra màn hình [cite: 5]
    athletes.forEach(athlete => {
        const listItem = document.createElement('li'); // Tạo một thẻ <li> mới
        listItem.textContent = athlete.name; // Ghi tên VĐV vào thẻ
        athleteListElement.appendChild(listItem); // Thêm thẻ <li> vào danh sách
    });

    // Lấy nút "Yêu cầu phân tích" và khu vực kết quả từ HTML
    const analyzeButton = document.getElementById('analyze-button');
    const resultDiv = document.getElementById('analysis-result');

    // Thêm sự kiện "click" cho nút bấm
    analyzeButton.addEventListener('click', function() {
        // Đây là nơi bạn sẽ gọi đến "bộ não" AI ở Backend trong tương lai [cite: 11, 16]
        // Hiện tại, chúng ta chỉ hiển thị một thông báo giả
        resultDiv.innerHTML = `
            <p style="color: green;"><strong>Đã gửi yêu cầu phân tích!</strong></p>
            <p>Kết quả sẽ sớm được trả về từ máy chủ AI. [cite: 7]</p>
        `;
    });
});