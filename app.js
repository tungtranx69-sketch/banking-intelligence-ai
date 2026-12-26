// Không đặt API Key DLPL trong JavaScript công khai.
const API_BASE = "https://api.dulieuphapluat.vn/v1";
document.getElementById("docsBtn").addEventListener("click",()=>window.open("https://api.dulieuphapluat.vn/tai-lieu/bo-du-lieu/businesses","_blank","noopener"));
document.getElementById("lookupBtn").addEventListener("click",()=>{
 const tax=document.getElementById("taxCode").value.trim(), box=document.getElementById("lookupResult");
 if(!tax){box.textContent="Vui lòng nhập mã số thuế.";return;}
 if(!/^\\d{10}(\\d{3})?$/.test(tax)){box.textContent="Mã số thuế cần gồm 10 hoặc 13 chữ số.";return;}
 box.textContent="Chưa thể gọi trực tiếp từ GitHub Pages. DLPL quy định API Key chỉ được sử dụng từ máy chủ, không nhúng vào JavaScript trình duyệt. Đồng thời, endpoint /v1/businesses yêu cầu gói Starter+; gói Free không có quyền tra cứu hồ sơ doanh nghiệp.\n\nMST đã nhập: "+tax+"\nEndpoint khi có máy chủ và gói phù hợp:\n"+API_BASE+"/businesses?tax_code="+encodeURIComponent(tax);
});
document.getElementById("taxCode").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("lookupBtn").click();});