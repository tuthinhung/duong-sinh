/* ===== DỮ LIỆU CÁC BÀI DƯỠNG SINH =====
   Thêm bài mới: thêm 1 object vào mảng ROUTINES bên dưới (hoặc dán JSON trong app: "＋ Thêm bài").
   - id bài, id bước, id mục: chữ thường/số/gạch ngang, KHÔNG trùng nhau giữa các bài.
   - units[].kind: 'count' (đếm số lần) hoặc 'timer' (đếm ngược, def = số giây). Mặc định 'count'.
   - fig: tên hình minh hoạ có sẵn: probe, hammer, rollV, radial, moxa, zones (tuỳ chọn)
   - overview: [{src,cap}] ảnh chung của bước; units[].pics: [đường dẫn ảnh] ảnh riêng từng mục. */
const HUYET=[34,102,100,130,59,16,197,184,50,37,39];
const FRONT=[34,102,100,130,59,197,184,50,37,39],SIDE=[100,130,16,39,59];
const pics=h=>[FRONT.includes(h)&&`img/h${h}_front.webp`,SIDE.includes(h)&&`img/h${h}_side.webp`].filter(Boolean);
const OV=[{src:'img/all_front.webp',cap:'Mặt trước'},{src:'img/all_side.webp',cap:'Mặt nghiêng'}];
const SRC_HQ='Hình: dienchanviet.vn (Diện Chẩn Bùi Quốc Châu)';
window.ROUTINES=[
{id:'mat',title:'Thiên la địa võng mắt',icon:'👁',
 desc:'Phác đồ diện chẩn vùng mắt · 6 bước',
 source:'<a href="https://www.dienchanviet.com/dien-chan/phac-do-thien-la-dia-vong-dien-chan" target="_blank" rel="noopener">dienchanviet.com</a> · <a href="https://dienchantube.com/video-chi-tiet/thuc-hanh-dien-chan/thien-la-dia-vong-mat-thuc-hanh-dien-chan.html" target="_blank" rel="noopener">video dienchantube</a>',
 note:'Tài liệu <b>không ghi số lần</b>: các con số có nhãn <span class="tag">tạm</span> là mặc định, hãy sửa cho khớp video/thầy hướng dẫn. Không dùng khi mắt đau, mờ đột ngột, có mủ; cần khám bác sĩ nhãn khoa.',
 steps:[
 {id:'s1',title:'Bước 1 · Gạch các huyệt',tool:'Đầu dò / que dò (đầu nhỏ)',fig:'probe',
  figCap:'Que dò: gạch theo từng huyệt quanh hốc mắt. Làm cả hai bên.',
  how:'Dùng que dò <b>gạch</b> lần lượt từng huyệt quanh mắt theo thứ tự. Làm cả hai bên mắt. Đếm số lần gạch ở mỗi huyệt.',
  overview:OV,overviewTitle:'Sơ đồ vị trí cả 11 huyệt',overviewSrc:SRC_HQ,
  units:HUYET.map(h=>({id:'s1h'+h,label:'Huyệt '+h,say:'Huyệt '+h,def:3,unit:'lần gạch',pics:pics(h),picSrc:SRC_HQ}))},
 {id:'s2',title:'Bước 2 · Gõ nhẹ các huyệt',tool:'Búa gõ',fig:'hammer',
  figCap:'Búa: gõ NHẸ, đều tay lên các huyệt đã gạch. Không gõ vào nhãn cầu.',
  how:'Dùng búa <b>gõ nhẹ</b> lên các huyệt vừa gạch, cùng thứ tự như bước 1. Gõ nhẹ, đều tay.',
  caut:'Gõ nhẹ. Không để búa chạm vào nhãn cầu.',
  overview:OV,overviewTitle:'Sơ đồ vị trí cả 11 huyệt',overviewSrc:SRC_HQ,
  units:HUYET.map(h=>({id:'s2h'+h,label:'Huyệt '+h,say:'Huyệt '+h,def:10,unit:'lần gõ',pics:pics(h),picSrc:SRC_HQ}))},
 {id:'s3',title:'Bước 3 · Lăn đinh nhỏ quanh mắt',tool:'Lăn đinh nhỏ',fig:'rollV',
  figCap:'Lăn đinh nhỏ: lăn quanh mắt theo chiều DỌC (lên – xuống), từng mắt một.',
  how:'Dùng <b>lăn đinh nhỏ</b> lăn xung quanh mắt theo chiều <b>dọc</b>. Làm lần lượt từng mắt.',
  caut:'Lăn quanh xương hốc mắt, không lăn lên nhãn cầu.',
  units:[{id:'s3r',label:'Mắt phải',def:20,unit:'lượt lăn'},{id:'s3l',label:'Mắt trái',def:20,unit:'lượt lăn'}]},
 {id:'s4',title:'Bước 4 · Cào lớn ly tâm',tool:'Cào lớn',fig:'radial',
  figCap:'Cào lớn: cào quanh mắt theo hướng LY TÂM – từ mắt đi ra ngoài.',
  how:'Dùng <b>cào lớn</b> cào xung quanh mắt theo hướng <b>ly tâm</b> (từ mắt đi ra ngoài). Làm lần lượt từng mắt.',
  units:[{id:'s4r',label:'Mắt phải',def:20,unit:'lượt cào'},{id:'s4l',label:'Mắt trái',def:20,unit:'lượt cào'}]},
 {id:'s5',title:'Bước 5 · Dán cao hoặc hơ',tool:'Cao dán / điếu ngải cứu',fig:'moxa',
  figCap:'Dán cao lên các huyệt, hoặc hơ ngải: giữ điếu ngải cách da khoảng 1–2 cm.',
  how:'<b>Dán cao</b> lên các huyệt, hoặc <b>hơ</b>. Bấm Bắt đầu để đếm ngược thời gian.',
  caut:'Nếu hơ ngải: giữ cách da khoảng 1–2 cm, tránh bỏng; không để khói/tàn rơi vào mắt.',
  units:[{id:'s5',label:'Dán cao / hơ',say:'Dán cao hoặc hơ',kind:'timer',def:300,unit:'giây'}]},
 {id:'s6',title:'Bước 6 · Gạch vùng phản chiếu mắt',tool:'Que dò (đầu lớn)',fig:'zones',
  figCap:'Gạch vùng phản chiếu mắt ở lòng bàn tay, cổ gáy và sau lưng (đồ hình phản chiếu).',
  how:'<b>Gạch vùng phản chiếu mắt</b> ở lòng bàn tay, cổ gáy và sau lưng, lần lượt từng vùng.',
  units:[{id:'s6a',label:'Lòng bàn tay',def:10,unit:'lần gạch'},{id:'s6b',label:'Cổ gáy',def:10,unit:'lần gạch'},{id:'s6c',label:'Sau lưng',def:10,unit:'lần gạch'}]}
 ]}
];
