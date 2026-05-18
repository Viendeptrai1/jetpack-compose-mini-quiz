/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Trong mô hình Declarative UI của Jetpack Compose, nguyên lý hoạt động cốt lõi là gì?",
    options: [
      "Lập trình viên phải tự tìm View và thay đổi nội dung thủ công.",
      "UI = f(state) – Giao diện tự động phản chiếu dữ liệu (State) hiện tại.",
      "Giao diện được định nghĩa tĩnh trong file XML và không thay đổi.",
      "Hệ thống tự động xóa toàn bộ màn hình và vẽ lại mỗi giây một lần."
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    text: "Hàm mutableStateOf(0) đóng vai trò gì trong Compose?",
    options: [
      "Lưu trữ dữ liệu vào database của thiết bị.",
      "Tạo ra một biến không bao giờ thay đổi giá trị.",
      "Báo lỗi nếu người dùng nhập sai dữ liệu.",
      "Tạo ra một \"trạm phát sóng\" báo động cho hệ thống Compose biết để vẽ lại UI mỗi khi giá trị bên trong nó bị thay đổi."
    ],
    correctAnswer: 3
  },
  {
    id: 3,
    text: "Vì sao khai báo var count = 0 (biến Kotlin thông thường) lại không hoạt động đúng trong giao diện Compose?",
    options: [
      "Vì Kotlin không cho phép dùng biến var trong hàm Composable.",
      "Vì nó không biết cách kích hoạt Recomposition, và nếu Recomposition xảy ra, nó sẽ bị reset lại về 0.",
      "Vì số 0 không được hỗ trợ trong Compose.",
      "Vì biến thường chiếm quá nhiều bộ nhớ RAM."
    ],
    correctAnswer: 1
  },
  {
    id: 4,
    text: "Chức năng chính của từ khóa remember là gì?",
    options: [
      "Ghi nhớ các thao tác lịch sử của người dùng để làm tính năng Undo.",
      "Tự động lưu dữ liệu lên server.",
      "Tạo một ngăn nhớ đệm giúp giữ lại giá trị của biến xuyên suốt các lần giao diện tái cấu trúc (Recomposition) mà không bị khởi tạo lại từ đầu.",
      "Nhắc nhở lập trình viên viết code chuẩn."
    ],
    correctAnswer: 2
  },
  {
    id: 5,
    text: "Recomposition (Tái cấu trúc giao diện) sẽ diễn ra khi nào?",
    options: [
      "Khi có một State (mà hàm Composable đó đang đọc) bị thay đổi giá trị.",
      "Khi người dùng vừa mở ứng dụng lên.",
      "Xảy ra liên tục mỗi mili-giây.",
      "Khi điện thoại kết nối Wifi."
    ],
    correctAnswer: 0
  },
  {
    id: 6,
    text: "Hệ thống Compose cực kỳ thông minh với cơ chế \"Skip\" (Bỏ qua). Nó sẽ bỏ qua không vẽ lại một hàm Composable con khi nào?",
    options: [
      "Khi màn hình đó có quá nhiều nút bấm.",
      "Khi điện thoại người dùng sắp hết pin.",
      "Khi tham số truyền vào hàm con đó là Stable (ổn định) và không có sự thay đổi nào so với lần chạy trước.",
      "Khi hàm con đó là hàm Stateful."
    ],
    correctAnswer: 2
  }
];
