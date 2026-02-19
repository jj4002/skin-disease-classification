// Import images from assets
import actinicKeratosisImg from '../assets/images/Actinic Keratosis.jpg';
import benignKeratosisImg from '../assets/images/Benign Keratosis.jpg';
import dermatomfibromaImg from '../assets/images/Dermatofibroma.jpg';
import melanomaImg from '../assets/images/Melanoma.jpg';
import melanocyticNeviImg from '../assets/images/Melanocytic Nevi.jpg';
import basalCellCarcinomaImg from '../assets/images/Superficial_basal_cell_carcinoma.jpg';
import vascularLesionsImg from '../assets/images/Vascular Lesions.jpg';

// Dữ liệu các bệnh da liễu với hình ảnh thực tế
export const DISEASES_DATA = [
  {
    id: 'akiec',
    name: 'Bệnh sừng quang hóa',
    englishName: 'Actinic Keratosis',
    shortDescription: 'Tổn thương tiền ung thư do tiếp xúc ánh nắng',
    fullDescription: 'Bệnh sừng quang hóa là tổn thương tiền ung thư, thường xuất hiện ở vùng da tiếp xúc nhiều với ánh nắng mặt trời. Bệnh có thể tiến triển thành ung thư tế bào gai nếu không được điều trị.',
    symptoms: [
      'Vùng da khô, có vảy',
      'Màu đỏ hoặc nâu nhạt',
      'Bề mặt thô ráp',
      'Thường xuất hiện ở mặt, tay, cổ'
    ],
    riskLevel: 'Trung bình',
    treatment: [
      'Điều trị bằng laser',
      'Đông lạnh (cryotherapy)',
      'Thuốc bôi tại chỗ',
      'Phẫu thuật cắt bỏ'
    ],
    prevention: [
      'Tránh tiếp xúc trực tiếp với ánh nắng',
      'Sử dụng kem chống nắng SPF 30+',
      'Mặc quần áo bảo vệ',
      'Khám bác sĩ định kỳ'
    ],
    imageUrl: actinicKeratosisImg,
    sampleImages: [
      actinicKeratosisImg,
      actinicKeratosisImg,
      actinicKeratosisImg
    ]
  },
  {
    id: 'bcc',
    name: 'Ung thư tế bào đáy',
    englishName: 'Basal Cell Carcinoma',
    shortDescription: 'Loại ung thư da phổ biến nhất, phát triển chậm',
    fullDescription: 'Ung thư tế bào đáy là loại ung thư da phổ biến nhất, thường phát triển chậm và hiếm khi di căn. Bệnh thường xuất hiện ở vùng da tiếp xúc nhiều với ánh nắng.',
    symptoms: [
      'Nốt sần nhỏ, bóng',
      'Vết loét không lành',
      'Màu hồng hoặc đỏ',
      'Có thể chảy máu'
    ],
    riskLevel: 'Cao',
    treatment: [
      'Phẫu thuật cắt bỏ',
      'Xạ trị',
      'Điều trị bằng laser',
      'Thuốc bôi tại chỗ'
    ],
    prevention: [
      'Tránh tiếp xúc với ánh nắng',
      'Sử dụng kem chống nắng',
      'Khám bác sĩ ngay khi có dấu hiệu bất thường',
      'Theo dõi các nốt ruồi thay đổi'
    ],
    imageUrl: basalCellCarcinomaImg,
    sampleImages: [
      basalCellCarcinomaImg,
      basalCellCarcinomaImg,
      basalCellCarcinomaImg
    ]
  },
  {
    id: 'bkl',
    name: 'Bệnh sừng lành tính',
    englishName: 'Benign Keratosis',
    shortDescription: 'Tổn thương da lành tính, không nguy hiểm',
    fullDescription: 'Bệnh sừng lành tính là tổn thương da không nguy hiểm, thường xuất hiện ở người lớn tuổi. Bệnh có thể gây khó chịu về mặt thẩm mỹ nhưng không ảnh hưởng đến sức khỏe.',
    symptoms: [
      'Mảng da dày, có vảy',
      'Màu nâu hoặc đen',
      'Bề mặt thô ráp',
      'Thường xuất hiện ở lưng, ngực'
    ],
    riskLevel: 'Thấp',
    treatment: [
      'Không cần điều trị đặc biệt',
      'Có thể cắt bỏ nếu gây khó chịu',
      'Điều trị bằng laser',
      'Thuốc bôi làm mềm da'
    ],
    prevention: [
      'Giữ vệ sinh da sạch sẽ',
      'Tránh cào gãi',
      'Sử dụng kem dưỡng ẩm',
      'Khám bác sĩ nếu có thay đổi'
    ],
    imageUrl: benignKeratosisImg,
    sampleImages: [
      benignKeratosisImg,
      benignKeratosisImg,
      benignKeratosisImg
    ]
  },
  {
    id: 'df',
    name: 'U sợi da',
    englishName: 'Dermatofibroma',
    shortDescription: 'Khối u lành tính, thường xuất hiện ở chân',
    fullDescription: 'U sợi da là khối u lành tính, thường xuất hiện ở chân và có thể gây ngứa. Bệnh không nguy hiểm và có thể tự khỏi theo thời gian.',
    symptoms: [
      'Nốt sần nhỏ, cứng',
      'Màu nâu hoặc đỏ',
      'Có thể gây ngứa',
      'Thường xuất hiện ở chân'
    ],
    riskLevel: 'Thấp',
    treatment: [
      'Không cần điều trị nếu không gây khó chịu',
      'Phẫu thuật cắt bỏ nếu cần thiết',
      'Điều trị bằng laser',
      'Thuốc giảm ngứa'
    ],
    prevention: [
      'Tránh va chạm mạnh',
      'Giữ vệ sinh sạch sẽ',
      'Không cào gãi',
      'Khám bác sĩ nếu có thay đổi'
    ],
    imageUrl: dermatomfibromaImg,
    sampleImages: [
      dermatomfibromaImg,
      dermatomfibromaImg,
      dermatomfibromaImg
    ]
  },
  {
    id: 'mel',
    name: 'Ung thư tế bào hắc tố',
    englishName: 'Melanoma',
    shortDescription: 'Loại ung thư da nguy hiểm nhất, có thể di căn',
    fullDescription: 'Ung thư tế bào hắc tố là loại ung thư da nguy hiểm nhất, có thể di căn nhanh chóng đến các cơ quan khác. Việc phát hiện và điều trị sớm là rất quan trọng.',
    symptoms: [
      'Nốt ruồi thay đổi kích thước, màu sắc',
      'Bờ không đều, không đối xứng',
      'Màu sắc không đồng nhất',
      'Đường kính lớn hơn 6mm'
    ],
    riskLevel: 'Rất cao',
    treatment: [
      'Phẫu thuật cắt bỏ khẩn cấp',
      'Xạ trị',
      'Hóa trị',
      'Liệu pháp miễn dịch'
    ],
    prevention: [
      'Tránh tiếp xúc với ánh nắng',
      'Sử dụng kem chống nắng SPF 50+',
      'Theo dõi các nốt ruồi thay đổi',
      'Khám bác sĩ ngay khi có dấu hiệu bất thường'
    ],
    imageUrl: melanomaImg,
    sampleImages: [
      melanomaImg,
      melanomaImg,
      melanomaImg
    ]
  },
  {
    id: 'nv',
    name: 'Nốt ruồi',
    englishName: 'Melanocytic Nevi',
    shortDescription: 'Tổn thương da lành tính, thường có từ khi sinh',
    fullDescription: 'Nốt ruồi là tổn thương da lành tính, thường có từ khi sinh hoặc xuất hiện trong cuộc sống. Hầu hết nốt ruồi là vô hại, nhưng cần theo dõi sự thay đổi.',
    symptoms: [
      'Nốt sần nhỏ, tròn',
      'Màu nâu hoặc đen',
      'Bề mặt mịn',
      'Có thể có lông'
    ],
    riskLevel: 'Thấp',
    treatment: [
      'Không cần điều trị nếu bình thường',
      'Có thể cắt bỏ nếu gây khó chịu',
      'Theo dõi sự thay đổi',
      'Khám bác sĩ nếu có dấu hiệu bất thường'
    ],
    prevention: [
      'Tránh tiếp xúc trực tiếp với ánh nắng',
      'Sử dụng kem chống nắng',
      'Theo dõi sự thay đổi của nốt ruồi',
      'Khám bác sĩ định kỳ'
    ],
    imageUrl: melanocyticNeviImg,
    sampleImages: [
      melanocyticNeviImg,
      melanocyticNeviImg,
      melanocyticNeviImg
    ]
  },
  {
    id: 'vasc',
    name: 'Tổn thương mạch máu',
    englishName: 'Vascular Lesions',
    shortDescription: 'Các bệnh lý liên quan đến mạch máu dưới da',
    fullDescription: 'Tổn thương mạch máu bao gồm các bệnh lý liên quan đến mạch máu dưới da như u máu, giãn mao mạch. Bệnh có thể gây khó chịu về mặt thẩm mỹ.',
    symptoms: [
      'Vùng da đỏ hoặc tím',
      'Có thể sưng phù',
      'Cảm giác nóng rát',
      'Thay đổi kích thước'
    ],
    riskLevel: 'Thấp',
    treatment: [
      'Điều trị bằng laser',
      'Tiêm xơ hóa',
      'Phẫu thuật cắt bỏ',
      'Thuốc uống'
    ],
    prevention: [
      'Tránh va chạm mạnh',
      'Giữ vệ sinh sạch sẽ',
      'Theo dõi sự thay đổi',
      'Khám bác sĩ nếu cần thiết'
    ],
    imageUrl: vascularLesionsImg,
    sampleImages: [
      vascularLesionsImg,
      vascularLesionsImg,
      vascularLesionsImg
    ]
  }
];

// Hàm lấy bệnh theo ID
export const getDiseaseById = (id) => {
  return DISEASES_DATA.find(disease => disease.id === id);
};

// Hàm lấy tất cả bệnh
export const getAllDiseases = () => {
  return DISEASES_DATA;
};
