function toggleDropdown() {
        const menu = document.getElementById('dropdown-menu');
        const icon = document.getElementById('dropdown-icon');
        
        if (menu.style.display === 'block') {
            menu.style.display = 'none';
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        } else {
            menu.style.display = 'block';
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        }
    }

    // Hàm JS để xử lý checkbox màu sắc (để mô phỏng viền chọn)
    function toggleColor(element, checkboxId) {
        const checkbox = document.getElementById(checkboxId);
        
        // Đảo ngược trạng thái check
        checkbox.checked = !checkbox.checked;

        // Cập nhật class 'selected'
        if (checkbox.checked) {
            element.classList.add('selected');
        } else {
            element.classList.remove('selected');
        }
    }
    
    // Đóng dropdown khi click bên ngoài
    document.addEventListener('click', function(event) {
        const dropdownContainer = document.getElementById('dropdown-container');
        const menu = document.getElementById('dropdown-menu');
        if (dropdownContainer && menu && !dropdownContainer.contains(event.target)) {
            if (menu.style.display === 'block') {
                toggleDropdown(); // Sử dụng hàm toggle để cập nhật icon
            }
        }
    });
    // Hàm MỚI: Xử lý sự kiện khi click nút "Xem Thêm Sản Phẩm"
function loadMoreProducts() {
    // Đây là nơi bạn sẽ gọi API hoặc thêm các sản phẩm khác vào grid
    console.log("Loading more products...");
    // Ví dụ: Hiển thị thông báo (thay thế cho alert)
    alertMessage("Đang tải thêm sản phẩm...");
}
document.addEventListener('DOMContentLoaded', function() {
    const togglePassword = document.getElementById('toggle-password');
    const passwordField = document.getElementById('password-field');

    if (togglePassword && passwordField) {
        togglePassword.addEventListener('click', function() {
            // Thay đổi loại input: password <-> text
            const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordField.setAttribute('type', type);

            // Thay đổi icon: mắt thường <-> mắt gạch
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }

    // Gợi ý: Bạn có thể thêm các hàm xử lý form (form submission) tại đây nếu cần
});
// Đồng bộ thumbnail và main image + scroll
        const thumbnails = document.querySelectorAll('.thumbnail');
        const mainImage = document.getElementById('main-image');
        let currentIndex = 0;

        thumbnails.forEach((thumb, index) => {
            thumb.onclick = () => {
                currentIndex = index;
                mainImage.src = thumb.src.replace('thumb', 'main'); // giả sử tên file main tương ứng
                thumbnails.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            };
        });

        function changeImage(dir) {
            currentIndex = (currentIndex + dir + thumbnails.length) % thumbnails.length;
            const thumb = thumbnails[currentIndex];
            mainImage.src = thumb.src.replace('thumb', 'main');
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        // Chọn size
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
            };
        });

        // Thêm vào giỏ hàng + hiển thị số lượng
        let cartCount = 0;
        const cartBadge = document.getElementById('cart-count');
        document.getElementById('add-to-cart').onclick = () => {
            cartCount++;
            cartBadge.textContent = cartCount;
            cartBadge.style.display = 'block';
        };

        // Accordion
        function toggleAccordion(el) {
            const content = el.querySelector('.accordion-content');
            content.style.display = content.style.display === 'block' ? 'none' : 'block';
        }