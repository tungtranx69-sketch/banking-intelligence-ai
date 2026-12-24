const provinces = ["An Giang","Bà Rịa - Vũng Tàu","Bắc Giang","Bắc Kạn","Bạc Liêu","Bắc Ninh","Bến Tre","Bình Định","Bình Dương","Bình Phước","Bình Thuận","Cà Mau","Cần Thơ","Cao Bằng","Đà Nẵng","Đắk Lắk","Đắk Nông","Điện Biên","Đồng Nai","Đồng Tháp","Gia Lai","Hà Giang","Hà Nam","Hà Nội","Hà Tĩnh","Hải Dương","Hải Phòng","Hậu Giang","Hòa Bình","Hưng Yên","Khánh Hòa","Kiên Giang","Kon Tum","Lai Châu","Lâm Đồng","Lạng Sơn","Lào Cai","Long An","Nam Định","Nghệ An","Ninh Bình","Ninh Thuận","Phú Thọ","Phú Yên","Quảng Bình","Quảng Nam","Quảng Ngãi","Quảng Ninh","Quảng Trị","Sóc Trăng","Sơn La","Tây Ninh","Thái Bình","Thái Nguyên","Thanh Hóa","Thừa Thiên Huế","Tiền Giang","TP. Hồ Chí Minh","Trà Vinh","Tuyên Quang","Vĩnh Long","Vĩnh Phúc","Yên Bái"];
const sample = [
 {name:"Công ty Cổ phần Xây dựng Minh Phát",tax:"0109••••••",place:"Hà Nội",industry:"Xây dựng",desc:"Ví dụ minh họa hồ sơ doanh nghiệp. Cần đối chiếu dữ liệu đăng ký chính thức.",size:"Quy mô: chưa xác minh"},
 {name:"Công ty TNHH Thương mại An Phú",tax:"0317••••••",place:"TP. Hồ Chí Minh",industry:"Thương mại",desc:"Ví dụ minh họa hồ sơ doanh nghiệp. Không phải dữ liệu khách hàng thực.",size:"Quy mô: chưa xác minh"},
 {name:"Công ty Cổ phần Đầu tư Địa ốc Thành Công",tax:"2301••••••",place:"Bắc Ninh",industry:"Bất động sản",desc:"Ví dụ minh họa hồ sơ doanh nghiệp. Cần kết nối API để xác thực.",size:"Quy mô: chưa xác minh"}
];
const province=document.querySelector("#province");
provinces.sort((a,b)=>a.localeCompare(b,"vi")).forEach(p=>{let o=document.createElement("option");o.value=p;o.textContent=p;province.append(o)});
function render(){
 const q=document.querySelector("#keyword").value.trim().toLocaleLowerCase("vi"), p=province.value, i=document.querySelector("#industry").value;
 const rows=sample.filter(x=>(!q||(x.name+" "+x.tax+" "+x.industry).toLocaleLowerCase("vi").includes(q))&&(!p||x.place===p)&&(!i||x.industry===i));
 document.querySelector("#resultCount").textContent=rows.length+" kết quả mẫu";
 document.querySelector("#results").innerHTML=rows.length?rows.map(x=>`<article class="company"><div class="companytop"><div><h3>${x.name}</h3><p>Mã số thuế: ${x.tax}</p></div><span class="tag">${x.industry}</span></div><p>📍 ${x.place}</p><p>${x.desc}</p><div class="meta"><span>${x.size}</span><span>Chưa xác minh</span></div></article>`).join(""):'<p class="muted">Không có kết quả mẫu phù hợp. Khi kết nối API, kết quả sẽ được lấy từ nguồn dữ liệu thực tế.</p>';
 window.currentRows=rows;
}
document.querySelector("#searchBtn").addEventListener("click",render);
document.querySelector("#keyword").addEventListener("keydown",e=>{if(e.key==="Enter")render()});
province.addEventListener("change",render);document.querySelector("#industry").addEventListener("change",render);
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b===btn));["business","rates","tools"].forEach(id=>document.getElementById(id).classList.toggle("hidden",id!==btn.dataset.tab))}));
document.querySelector("#exportBtn").addEventListener("click",()=>{const rows=window.currentRows||[];const csv=["Tên doanh nghiệp,Mã số thuế,Tỉnh thành,Ngành nghề,Ghi chú",...rows.map(x=>[x.name,x.tax,x.place,x.industry,x.desc].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(","))].join("\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="danh_sach_doanh_nghiep_mau.csv";a.click();URL.revokeObjectURL(a.href)});
let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;const b=document.querySelector("#installBtn");b.hidden=false;b.onclick=async()=>{deferredPrompt.prompt();deferredPrompt=null;b.hidden=true}});
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();
const API_BASE = "https://thongtindoanhnghiep.co";

function buildLookupUrl(mode, rawValue) {
  const value = rawValue.trim();
  if (!value) throw new Error("Vui lòng nhập giá trị tra cứu.");

  if (mode === "mst") {
    return `${API_BASE}/api/company/${encodeURIComponent(value)}`;
  }

  const params = new URLSearchParams({ [mode]: value, p: "1", r: "20" });
  return `${API_BASE}/api/company?${params.toString()}`;
}

async function fetchCompanyData(mode, value) {
  const url = buildLookupUrl(mode, value);
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Lỗi gọi API (${res.status})`);
  }
  return res.json();
}

document.getElementById("search-btn")?.addEventListener("click", async () => {
  const mode = document.getElementById("search-mode").value;
  const value = document.getElementById("search-value").value;
  const box = document.getElementById("result-box");

  box.textContent = "Đang tra cứu...";
  try {
    const data = await fetchCompanyData(mode, value);
    // In tạm JSON thô để kiểm tra đúng cấu trúc field trước khi dựng bảng
    box.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    box.textContent = `Không tra cứu được: ${err.message}`;
  }
});
