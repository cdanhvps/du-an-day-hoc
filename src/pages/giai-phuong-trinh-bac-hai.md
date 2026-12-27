---
layout: ../layouts/Layout.astro
title: Giải phương trình bậc hai một ẩn
---

# BÀI HỌC: GIẢI PHƯƠNG TRÌNH BẬC HAI MỘT ẨN

> **Môn học:** Toán  
> **Đối tượng:** Học sinh lớp 9 (có thể điều chỉnh theo chương trình và kế hoạch dạy học của giáo viên)  
> **Chủ đề:** Phương trình bậc hai một ẩn  
> **Mục tiêu:** Nhận dạng phương trình bậc hai; tính biệt thức $\Delta$; xác định số nghiệm; giải phương trình và vận dụng vào bài tập.

---

## I. MỤC TIÊU BÀI HỌC

Sau bài học, học sinh có thể:

1. Nhận biết phương trình bậc hai một ẩn và xác định đúng các hệ số $a,b,c$.
2. Tính được biệt thức $\Delta=b^2-4ac$.
3. Dựa vào dấu của $\Delta$ để xác định số nghiệm thực của phương trình.
4. Vận dụng công thức nghiệm để giải phương trình bậc hai.
5. Kiểm tra nghiệm và trình bày lời giải rõ ràng, chính xác.

## II. KIẾN THỨC CẦN NHỚ

### 1. Định nghĩa phương trình bậc hai một ẩn

Phương trình bậc hai một ẩn là phương trình có dạng:

$$
ax^2+bx+c=0
$$

Trong đó:

- $x$ là ẩn số.
- $a,b,c$ là các hệ số đã cho.
- $a\ne 0$.

**Lưu ý:** Nếu $a=0$, phương trình không còn là phương trình bậc hai.

**Ví dụ**

- $2x^2-3x+1=0$ là phương trình bậc hai với $a=2,\ b=-3,\ c=1$.
- $x^2-9=0$ là phương trình bậc hai với $a=1,\ b=0,\ c=-9$.
- $3x+5=0$ không phải phương trình bậc hai vì hệ số của $x^2$ bằng $0$.

### 2. Biệt thức của phương trình bậc hai

Với phương trình:

$$
ax^2+bx+c=0 \qquad (a\ne 0)
$$

Ta đặt:

$$
\Delta=b^2-4ac
$$

Biểu thức $\Delta$ được gọi là **biệt thức** của phương trình bậc hai.

### 3. Số nghiệm của phương trình

Dựa vào giá trị của $\Delta$, ta có:

| Điều kiện | Kết luận |
|---|---|
| $\Delta>0$ | Phương trình có hai nghiệm phân biệt. |
| $\Delta=0$ | Phương trình có nghiệm kép. |
| $\Delta<0$ | Phương trình vô nghiệm trong tập số thực. |

### 4. Công thức nghiệm

Khi $\Delta>0$, phương trình có hai nghiệm phân biệt:

$$
x_1=\frac{-b+\sqrt{\Delta}}{2a},
\qquad
x_2=\frac{-b-\sqrt{\Delta}}{2a}
$$

Khi $\Delta=0$, phương trình có nghiệm kép:

$$
x_1=x_2=-\frac{b}{2a}
$$

Khi $\Delta<0$, phương trình không có nghiệm thực.

### 5. Công thức nghiệm thu gọn

Trong trường hợp $b=2b'$, ta có thể tính:

$$
\Delta'=b'^2-ac
$$

- Nếu $\Delta'>0$, phương trình có hai nghiệm phân biệt:

$$
x_1=\frac{-b'+\sqrt{\Delta'}}{a},
\qquad
x_2=\frac{-b'-\sqrt{\Delta'}}{a}
$$

- Nếu $\Delta'=0$, phương trình có nghiệm kép:

$$
x=-\frac{b'}{a}
$$

- Nếu $\Delta'<0$, phương trình vô nghiệm trong tập số thực.

**Ghi nhớ:** Công thức nghiệm thu gọn chỉ thuận tiện khi hệ số $b$ là số chẵn hoặc có thể viết dưới dạng $2b'$.

---

## III. QUY TRÌNH GIẢI PHƯƠNG TRÌNH BẬC HAI

Với phương trình $ax^2+bx+c=0$, $a\ne0$, thực hiện theo các bước:

1. **Đưa phương trình về dạng chuẩn:** $ax^2+bx+c=0$.
2. **Xác định hệ số:** ghi rõ $a,b,c$, chú ý dấu của từng hệ số.
3. **Tính biệt thức:** $\Delta=b^2-4ac$.
4. **Xét dấu của $\Delta$:**
   - $\Delta>0$: tính hai nghiệm phân biệt.
   - $\Delta=0$: tính nghiệm kép.
   - $\Delta<0$: kết luận phương trình vô nghiệm thực.
5. **Kết luận:** viết tập nghiệm và kiểm tra lại nếu cần.

## IV. CÁC VÍ DỤ MINH HỌA

### Ví dụ 1. Phương trình có hai nghiệm phân biệt

Giải phương trình:

$$
x^2-5x+6=0
$$

**Bước 1.** Xác định hệ số:

$$
a=1,\qquad b=-5,\qquad c=6
$$

**Bước 2.** Tính biệt thức:

$$
\Delta=b^2-4ac=(-5)^2-4\cdot1\cdot6
$$

$$
\Delta=25-24=1>0
$$

Vậy phương trình có hai nghiệm phân biệt.

**Bước 3.** Tính nghiệm:

$$
x_1=\frac{-(-5)+\sqrt{1}}{2\cdot1}
=\frac{5+1}{2}=3
$$

$$
x_2=\frac{-(-5)-\sqrt{1}}{2\cdot1}
=\frac{5-1}{2}=2
$$

**Kết luận:**

$$
S=\{2;3\}
$$

### Ví dụ 2. Phương trình có nghiệm kép

Giải phương trình:

$$
x^2-4x+4=0
$$

Ta có:

$$
a=1,\qquad b=-4,\qquad c=4
$$

Tính biệt thức:

$$
\Delta=(-4)^2-4\cdot1\cdot4=16-16=0
$$

Vì $\Delta=0$, phương trình có nghiệm kép:

$$
x=-\frac{b}{2a}
=-\frac{-4}{2\cdot1}=2
$$

**Kết luận:**

$$
S=\{2\}
$$

### Ví dụ 3. Phương trình vô nghiệm thực

Giải phương trình:

$$
x^2+2x+5=0
$$

Ta có:

$$
a=1,\qquad b=2,\qquad c=5
$$

Tính biệt thức:

$$
\Delta=2^2-4\cdot1\cdot5=4-20=-16<0
$$

Vì $\Delta<0$, phương trình vô nghiệm trong tập số thực.

**Kết luận:**

$$
S=\varnothing
$$

### Ví dụ 4. Phương trình có hệ số không bằng 1

Giải phương trình:

$$
2x^2-7x+3=0
$$

Ta có:

$$
a=2,\qquad b=-7,\qquad c=3
$$

Tính biệt thức:

$$
\Delta=(-7)^2-4\cdot2\cdot3=49-24=25>0
$$

Phương trình có hai nghiệm phân biệt:

$$
x_1=\frac{-(-7)+\sqrt{25}}{2\cdot2}
=\frac{7+5}{4}=3
$$

$$
x_2=\frac{-(-7)-\sqrt{25}}{2\cdot2}
=\frac{7-5}{4}=\frac12
$$

**Kết luận:**

$$
S=\left\{\frac12;3\right\}
$$

### Ví dụ 5. Sử dụng công thức nghiệm thu gọn

Giải phương trình:

$$
x^2-6x+5=0
$$

Ta có $a=1,\ b=-6=2(-3)$, $c=5$. Suy ra $b'=-3$.

Tính:

$$
\Delta'=b'^2-ac=(-3)^2-1\cdot5=9-5=4>0
$$

Hai nghiệm là:

$$
x_1=\frac{-b'+\sqrt{\Delta'}}{a}
=\frac{3+2}{1}=5
$$

$$
x_2=\frac{-b'-\sqrt{\Delta'}}{a}
=\frac{3-2}{1}=1
$$

**Kết luận:**

$$
S=\{1;5\}
$$

---

## V. MỘT SỐ CÁCH GIẢI KHÁC

Ngoài công thức nghiệm, một số phương trình có thể giải nhanh bằng cách phân tích thành nhân tử hoặc đưa về bình phương.

### 1. Phân tích thành nhân tử

Ví dụ:

$$
x^2-5x+6=0
$$

Ta phân tích:

$$
(x-2)(x-3)=0
$$

Suy ra:

$$
x-2=0\quad\text{hoặc}\quad x-3=0
$$

Vậy $x=2$ hoặc $x=3$.

### 2. Đưa về bình phương

Ví dụ:

$$
x^2-6x+9=0
$$

Ta có:

$$
(x-3)^2=0
$$

Suy ra $x=3$.

**Lưu ý:** Có thể chọn cách giải phù hợp để lời giải ngắn gọn, nhưng cần bảo đảm các phép biến đổi tương đương và không làm mất nghiệm.

---

## VI. NHỮNG LỖI HỌC SINH THƯỜNG GẶP

1. **Nhầm dấu hệ số:** Với $x^2-5x+6=0$, phải xác định $b=-5$, không phải $b=5$.
2. **Tính sai biệt thức:** Cần viết đủ $\Delta=b^2-4ac$, đặc biệt chú ý dấu âm và dấu ngoặc.
3. **Quên điều kiện $a\ne0$:** Nếu $a=0$, không áp dụng công thức nghiệm bậc hai.
4. **Nhầm mẫu số:** Mẫu số của công thức nghiệm là $2a$, không phải $2$.
5. **Kết luận thiếu:** Cần ghi rõ phương trình có hai nghiệm phân biệt, nghiệm kép hay vô nghiệm thực và nêu tập nghiệm.

## VII. BÀI TẬP LUYỆN TẬP

### A. Nhận biết

**Bài 1.** Trong các phương trình sau, phương trình nào là phương trình bậc hai một ẩn? Hãy xác định $a,b,c$ ở mỗi phương trình bậc hai.

a) $3x^2-2x+1=0$

b) $5x-7=0$

c) $-x^2+4=0$

d) $2x^2+3x=0$

### B. Tính biệt thức và xác định số nghiệm

**Bài 2.** Không cần tính nghiệm, hãy xác định số nghiệm thực của mỗi phương trình:

a) $x^2-3x+2=0$

b) $x^2+4x+4=0$

c) $2x^2+x+3=0$

### C. Giải phương trình

**Bài 3.** Giải các phương trình sau bằng công thức nghiệm:

a) $x^2-7x+12=0$

b) $x^2+2x-8=0$

c) $2x^2-5x+2=0$

d) $3x^2+6x+3=0$

e) $x^2-2x+5=0$

### D. Vận dụng

**Bài 4.** Một hình chữ nhật có chiều rộng là $x$ (m), chiều dài hơn chiều rộng $3$ m và diện tích bằng $40\text{ m}^2$. Hãy lập phương trình và tìm kích thước hình chữ nhật.

**Bài 5.** Tìm một số tự nhiên, biết bình phương của số đó hơn 5 lần số đó là 14.

---

## VIII. ĐÁP ÁN VÀ HƯỚNG DẪN NGẮN

### Bài 1

- a) Là phương trình bậc hai: $a=3,\ b=-2,\ c=1$.
- b) Không phải phương trình bậc hai.
- c) Là phương trình bậc hai: $a=-1,\ b=0,\ c=4$.
- d) Là phương trình bậc hai: $a=2,\ b=3,\ c=0$.

### Bài 2

a) $\Delta=(-3)^2-4\cdot1\cdot2=1>0$: hai nghiệm phân biệt.

b) $\Delta=4^2-4\cdot1\cdot4=0$: nghiệm kép.

c) $\Delta=1^2-4\cdot2\cdot3=-23<0$: vô nghiệm thực.

### Bài 3

a) $x^2-7x+12=0$

$$
\Delta=49-48=1
$$

$$
S=\{3;4\}
$$

b) $x^2+2x-8=0$

$$
\Delta=4+32=36
$$

$$
S=\{-4;2\}
$$

c) $2x^2-5x+2=0$

$$
\Delta=25-16=9
$$

$$
S=\left\{\frac12;2\right\}
$$

d) $3x^2+6x+3=0$

$$
\Delta=36-36=0
$$

$$
S=\{-1\}
$$

e) $x^2-2x+5=0$

$$
\Delta=4-20=-16<0
$$

Phương trình vô nghiệm thực, $S=\varnothing$.

### Bài 4

Gọi chiều rộng là $x$ (m), điều kiện $x>0$. Chiều dài là $x+3$ (m).

Theo đề bài:

$$
x(x+3)=40
$$

Suy ra:

$$
x^2+3x-40=0
$$

Ta có:

$$
\Delta=3^2-4\cdot1\cdot(-40)=169
$$

$$
x_1=\frac{-3+13}{2}=5,\qquad
x_2=\frac{-3-13}{2}=-8
$$

Do $x>0$, nhận $x=5$, loại $x=-8$.

Vậy chiều rộng là $5$ m, chiều dài là $8$ m.

### Bài 5

Gọi số tự nhiên cần tìm là $x$, $x\ge0$.

Theo đề bài:

$$
x^2-5x=14
$$

Hay:

$$
x^2-5x-14=0
$$

Ta có:

$$
\Delta=(-5)^2-4\cdot1\cdot(-14)=81
$$

$$
x_1=\frac{5+9}{2}=7,\qquad
x_2=\frac{5-9}{2}=-2
$$

Vì $x$ là số tự nhiên nên nhận $x=7$.

---

## IX. GHI NHỚ CUỐI BÀI

- Phương trình bậc hai một ẩn có dạng $ax^2+bx+c=0$, với $a\ne0$.
- Biệt thức: $\Delta=b^2-4ac$.
- $\Delta>0$: hai nghiệm phân biệt; $\Delta=0$: nghiệm kép; $\Delta<0$: vô nghiệm thực.
- Khi thay số vào công thức, cần đặt ngoặc với các hệ số âm.
- Sau khi giải, phải kết luận tập nghiệm và đối chiếu điều kiện của bài toán (nếu có).

## X. GỢI Ý TỔ CHỨC HOẠT ĐỘNG DẠY HỌC

1. **Khởi động:** Giáo viên đưa ra phương trình $x^2-5x+6=0$, yêu cầu học sinh thử tìm hai số có tổng bằng $5$, tích bằng $6$.
2. **Hình thành kiến thức:** Học sinh nhận dạng dạng tổng quát, xác định hệ số và tìm hiểu biệt thức $\Delta$.
3. **Luyện tập:** Học sinh làm lần lượt bài tập tính $\Delta$, xác định số nghiệm và giải phương trình.
4. **Vận dụng:** Học sinh lập phương trình từ bài toán thực tế ở Bài 4 hoặc Bài 5.
5. **Đánh giá:** Giáo viên yêu cầu học sinh nêu lại quy trình giải và giải thích ý nghĩa của ba trường hợp của $\Delta$.

---

### Ghi chú về hiển thị công thức trong Markdown

- Công thức trên một dòng dùng cặp dấu `$ ... $`.
- Công thức riêng một dòng dùng cặp dấu `$$ ... $$`.
- Khi hiển thị trên website, có thể dùng KaTeX hoặc MathJax; cần bật chế độ nhận diện cả công thức inline và công thức dạng khối.
- Nội dung công thức trong tệp này dùng cú pháp LaTeX phổ biến, phù hợp với phần lớn trình kết xuất Markdown có hỗ trợ toán học.
