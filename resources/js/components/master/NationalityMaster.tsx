import React, { useState } from 'react';
import { Search, Plus, Save, X as XIcon, Edit2, Trash2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { toast } from 'sonner@2.0.3';

interface Nationality {
  id: number;
  code: string;
  description: string;
  isActive: boolean;
}

export function NationalityMaster() {
  // Initial data
  const [nationalities, setNationalities] = useState<Nationality[]>([
    { id: 1, code: 'AF', description: 'AFGHANI', isActive: true },
    { id: 2, code: 'AX', description: 'ALAND ISLANDS', isActive: true },
    { id: 3, code: 'AL', description: 'ALBANIA', isActive: true },
    { id: 4, code: 'DZ', description: 'ALGERIA', isActive: true },
    { id: 5, code: 'US', description: 'AMERICAN', isActive: true },
    { id: 6, code: 'AD', description: 'ANDORRAN', isActive: true },
    { id: 7, code: 'AO', description: 'ANGOLIAN', isActive: true },
    { id: 8, code: 'AI', description: 'ANGUILLAN', isActive: true },
    { id: 9, code: 'AQ', description: 'ANTARCTIC', isActive: true },
    { id: 10, code: 'AG', description: 'ANTIGUA AND BARBUDA', isActive: true },
    { id: 11, code: 'AR', description: 'ARGENTINIAN', isActive: true },
    { id: 12, code: 'AM', description: 'ARMENIAN', isActive: true },
    { id: 13, code: 'AW', description: 'ARUBAN', isActive: true },
    { id: 14, code: 'AU', description: 'AUSTRALIAN', isActive: true },
    { id: 15, code: 'AT', description: 'AUSTRIAN', isActive: true },
    { id: 16, code: 'AZ', description: 'AZERBAIJANI', isActive: true },
    { id: 17, code: 'BS', description: 'BAHAMAS', isActive: true },
    { id: 18, code: 'BH', description: 'BAHRAINI', isActive: true },
    { id: 19, code: 'BD', description: 'BANGLADESHI', isActive: true },
    { id: 20, code: 'BB', description: 'BARBADOS', isActive: true },
    { id: 21, code: 'BY', description: 'BELARUS', isActive: true },
    { id: 22, code: 'BE', description: 'BELGIUM', isActive: true },
    { id: 23, code: 'BZ', description: 'BELIZE', isActive: true },
    { id: 24, code: 'BJ', description: 'BENIN', isActive: true },
    { id: 25, code: 'BM', description: 'BERMUDA', isActive: true },
    { id: 26, code: 'BT', description: 'BHUTAN', isActive: true },
    { id: 27, code: 'BO', description: 'BOLIVIA', isActive: true },
    { id: 28, code: 'BA', description: 'BOSNIA AND HERZEGOVINA', isActive: true },
    { id: 29, code: 'BW', description: 'BOTSWANA', isActive: true },
    { id: 30, code: 'BV', description: 'BOUVET ISLAND', isActive: true },
    { id: 31, code: 'BR', description: 'BRAZILIAN', isActive: true },
    { id: 32, code: 'IO', description: 'BRITISH INDIAN OCEAN TERRITORY', isActive: true },
    { id: 33, code: 'BN', description: 'BRUNEI', isActive: true },
    { id: 34, code: 'BG', description: 'BULGARIAN', isActive: true },
    { id: 35, code: 'BF', description: 'BURKINA FASO', isActive: true },
    { id: 36, code: 'BI', description: 'BURUNDI', isActive: true },
    { id: 37, code: 'KH', description: 'CAMBODIAN', isActive: true },
    { id: 38, code: 'CM', description: 'CAMEROON', isActive: true },
    { id: 39, code: 'CA', description: 'CANADIAN', isActive: true },
    { id: 40, code: 'CV', description: 'CAPE VERDE', isActive: true },
    { id: 41, code: 'KY', description: 'CAYMAN ISLANDS', isActive: true },
    { id: 42, code: 'CF', description: 'CENTRAL AFRICAN REPUBLIC', isActive: true },
    { id: 43, code: 'TD', description: 'CHAD', isActive: true },
    { id: 44, code: 'CL', description: 'CHILEAN', isActive: true },
    { id: 45, code: 'CN', description: 'CHINESE', isActive: true },
    { id: 46, code: 'CX', description: 'CHRISTMAS ISLAND', isActive: true },
    { id: 47, code: 'CC', description: 'COCOS (KEELING) ISLANDS', isActive: true },
    { id: 48, code: 'CO', description: 'COLOMBIAN', isActive: true },
    { id: 49, code: 'KM', description: 'COMOROS', isActive: true },
    { id: 50, code: 'CG', description: 'CONGO', isActive: true },
    { id: 51, code: 'CD', description: 'CONGO, THE DEMOCRATIC REPUBLIC OF THE', isActive: true },
    { id: 52, code: 'CK', description: 'COOK ISLANDS', isActive: true },
    { id: 53, code: 'CR', description: 'COSTA RICAN', isActive: true },
    { id: 54, code: 'CI', description: 'COTE D IVOIRE', isActive: true },
    { id: 55, code: 'HR', description: 'CROATIAN', isActive: true },
    { id: 56, code: 'CU', description: 'CUBAN', isActive: true },
    { id: 57, code: 'CY', description: 'CYPRIOT', isActive: true },
    { id: 58, code: 'CZ', description: 'CZECH', isActive: true },
    { id: 59, code: 'DK', description: 'DANISH', isActive: true },
    { id: 60, code: 'DJ', description: 'DJIBOUTI', isActive: true },
    { id: 61, code: 'DM', description: 'DOMINICA', isActive: true },
    { id: 62, code: 'DO', description: 'DOMINICAN REPUBLIC', isActive: true },
    { id: 63, code: 'EC', description: 'ECUADOR', isActive: true },
    { id: 64, code: 'EG', description: 'EGYPTIAN', isActive: true },
    { id: 65, code: 'SV', description: 'EL SALVADOR', isActive: true },
    { id: 66, code: 'GQ', description: 'EQUATORIAL GUINEA', isActive: true },
    { id: 67, code: 'ER', description: 'ERITREA', isActive: true },
    { id: 68, code: 'EE', description: 'ESTONIAN', isActive: true },
    { id: 69, code: 'ET', description: 'ETHIOPIAN', isActive: true },
    { id: 70, code: 'FK', description: 'FALKLAND ISLANDS (MALVINAS)', isActive: true },
    { id: 71, code: 'FO', description: 'FAROE ISLANDS', isActive: true },
    { id: 72, code: 'FJ', description: 'FIJI', isActive: true },
    { id: 73, code: 'FI', description: 'FINNISH', isActive: true },
    { id: 74, code: 'FR', description: 'FRENCH', isActive: true },
    { id: 75, code: 'GF', description: 'FRENCH GUIANA', isActive: true },
    { id: 76, code: 'PF', description: 'FRENCH POLYNESIA', isActive: true },
    { id: 77, code: 'TF', description: 'FRENCH SOUTHERN TERRITORIES', isActive: true },
    { id: 78, code: 'GA', description: 'GABON', isActive: true },
    { id: 79, code: 'GM', description: 'GAMBIAN', isActive: true },
    { id: 80, code: 'GE', description: 'GEORGIAN', isActive: true },
    { id: 81, code: 'DE', description: 'GERMAN', isActive: true },
    { id: 82, code: 'GH', description: 'GHANAIAN', isActive: true },
    { id: 83, code: 'GI', description: 'GIBRALTAR', isActive: true },
    { id: 84, code: 'GR', description: 'GREEK', isActive: true },
    { id: 85, code: 'GL', description: 'GREENLAND', isActive: true },
    { id: 86, code: 'GD', description: 'GRENADA', isActive: true },
    { id: 87, code: 'GP', description: 'GUADELOUPE', isActive: true },
    { id: 88, code: 'GU', description: 'GUAM', isActive: true },
    { id: 89, code: 'GT', description: 'GUATEMALA', isActive: true },
    { id: 90, code: 'GG', description: 'GUERNSEY', isActive: true },
    { id: 91, code: 'GN', description: 'GUINEA', isActive: true },
    { id: 92, code: 'GW', description: 'GUINEA-BISSAU', isActive: true },
    { id: 93, code: 'GY', description: 'GUYANA', isActive: true },
    { id: 94, code: 'HT', description: 'HAITI', isActive: true },
    { id: 95, code: 'HM', description: 'HEARD ISLAND AND MCDONALD ISLANDS', isActive: true },
    { id: 96, code: 'VA', description: 'HOLY SEE (VATICAN CITY STATE)', isActive: true },
    { id: 97, code: 'HN', description: 'HONDURAS', isActive: true },
    { id: 98, code: 'HK', description: 'HONG KONG', isActive: true },
    { id: 99, code: 'HU', description: 'HUNGARIAN', isActive: true },
    { id: 100, code: 'IS', description: 'ICELAND', isActive: true },
    { id: 101, code: 'IN', description: 'INDIAN', isActive: true },
    { id: 102, code: 'ID', description: 'INDONESIAN', isActive: true },
    { id: 103, code: 'IR', description: 'IRANIAN', isActive: true },
    { id: 104, code: 'IQ', description: 'IRAQI', isActive: true },
    { id: 105, code: 'IE', description: 'IRISH', isActive: true },
    { id: 106, code: 'IM', description: 'ISLE OF MAN', isActive: true },
    { id: 107, code: 'IL', description: 'ISRAELI', isActive: true },
    { id: 108, code: 'IT', description: 'ITALIAN', isActive: true },
    { id: 109, code: 'JM', description: 'JAMAICA', isActive: true },
    { id: 110, code: 'JP', description: 'JAPANESE', isActive: true },
    { id: 111, code: 'JE', description: 'JERSEY', isActive: true },
    { id: 112, code: 'JO', description: 'JORDAN', isActive: true },
    { id: 113, code: 'KZ', description: 'KAZAKHSTAN', isActive: true },
    { id: 114, code: 'KE', description: 'KENYAN', isActive: true },
    { id: 115, code: 'KI', description: 'KIRIBATI', isActive: true },
    { id: 116, code: 'KP', description: 'KOREA, DEMOCRATIC PEOPLE S REPUBLIC OF', isActive: true },
    { id: 117, code: 'KR', description: 'KOREAN', isActive: true },
    { id: 118, code: 'KW', description: 'KUWAITI', isActive: true },
    { id: 119, code: 'KG', description: 'KYRGYZSTAN', isActive: true },
    { id: 120, code: 'LA', description: 'LAO PEOPLE S DEMOCRATIC REPUBLIC', isActive: true },
    { id: 121, code: 'LV', description: 'LATVIA', isActive: true },
    { id: 122, code: 'LB', description: 'LEBANESE', isActive: true },
    { id: 123, code: 'LS', description: 'LESOTHO', isActive: true },
    { id: 124, code: 'LR', description: 'LIBERIAN', isActive: true },
    { id: 125, code: 'LY', description: 'LIBYAN ARAB JAMAHIRIYA', isActive: true },
    { id: 126, code: 'LI', description: 'LIECHTENSTEIN', isActive: true },
    { id: 127, code: 'LT', description: 'LITHUANIAN', isActive: true },
    { id: 128, code: 'LU', description: 'LUXEMBOURG', isActive: true },
    { id: 129, code: 'MO', description: 'MACAO', isActive: true },
    { id: 130, code: 'MK', description: 'MACEDONIA, THE FORMER YUGOSLAV REPUBLIC OF', isActive: true },
    { id: 131, code: 'MG', description: 'MADAGASCAR', isActive: true },
    { id: 132, code: 'MW', description: 'MALAWI', isActive: true },
    { id: 133, code: 'MY', description: 'MALAYSIAN', isActive: true },
    { id: 134, code: 'MV', description: 'MALDIVES', isActive: true },
    { id: 135, code: 'ML', description: 'MALI', isActive: true },
    { id: 136, code: 'MT', description: 'MALTA', isActive: true },
    { id: 137, code: 'MH', description: 'MARSHALL ISLANDS', isActive: true },
    { id: 138, code: 'MQ', description: 'MARTINIQUE', isActive: true },
    { id: 139, code: 'MR', description: 'MAURITANIA', isActive: true },
    { id: 140, code: 'MU', description: 'MAURITIUS', isActive: true },
    { id: 141, code: 'YT', description: 'MAYOTTE', isActive: true },
    { id: 142, code: 'MX', description: 'MEXICAN', isActive: true },
    { id: 143, code: 'FM', description: 'MICRONESIA, FEDERATED STATES OF', isActive: true },
    { id: 144, code: 'MD', description: 'MOLDOVA, REPUBLIC OF', isActive: true },
    { id: 145, code: 'MC', description: 'MONACO', isActive: true },
    { id: 146, code: 'MN', description: 'MONGOLIAN', isActive: true },
    { id: 147, code: 'ME', description: 'MONTENEGRO', isActive: true },
    { id: 148, code: 'MS', description: 'MONTSERRAT', isActive: true },
    { id: 149, code: 'MA', description: 'MOROCCAN', isActive: true },
    { id: 150, code: 'MZ', description: 'MOZAMBIQUE', isActive: true },
    { id: 151, code: 'MM', description: 'MYANMAR', isActive: true },
    { id: 152, code: 'NA', description: 'NAMIBIA', isActive: true },
    { id: 153, code: 'NR', description: 'NAURU', isActive: true },
    { id: 154, code: 'NP', description: 'NEPALESE', isActive: true },
    { id: 155, code: 'NL', description: 'NETHERLANDS', isActive: true },
    { id: 156, code: 'AN', description: 'NETHERLANDS ANTILLES', isActive: true },
    { id: 157, code: 'NC', description: 'NEW CALEDONIA', isActive: true },
    { id: 158, code: 'NZ', description: 'NEW ZEALAND', isActive: true },
    { id: 159, code: 'NI', description: 'NICARAGUA', isActive: true },
    { id: 160, code: 'NE', description: 'NIGER', isActive: true },
    { id: 161, code: 'NG', description: 'NIGERIAN', isActive: true },
    { id: 162, code: 'NU', description: 'NIUE', isActive: true },
    { id: 163, code: 'NF', description: 'NORFOLK ISLAND', isActive: true },
    { id: 164, code: 'MP', description: 'NORTHERN MARIANA ISLANDS', isActive: true },
    { id: 165, code: 'ND', description: 'NORTH KOREAN', isActive: true },
    { id: 166, code: 'NW', description: 'NORWAY', isActive: true },
    { id: 167, code: 'NO', description: 'NORWEGIAN', isActive: true },
    { id: 168, code: 'OM', description: 'OMANI', isActive: true },
    { id: 169, code: 'PK', description: 'PAKISTANI', isActive: true },
    { id: 170, code: 'PW', description: 'PALAU', isActive: true },
    { id: 171, code: 'PS', description: 'PALESTINIAN PALESTINIAN TERRITORY, OCCUPIED', isActive: true },
    { id: 172, code: 'PA', description: 'PANAMANIAN', isActive: true },
    { id: 173, code: 'PG', description: 'PAPUA NEW GUINEA', isActive: true },
    { id: 174, code: 'PY', description: 'PARAGUAYAN', isActive: true },
    { id: 175, code: 'PE', description: 'PERUVIAN', isActive: true },
    { id: 176, code: 'PN', description: 'PITCAIRN', isActive: true },
    { id: 177, code: 'PL', description: 'POLAND', isActive: true },
    { id: 178, code: 'PO', description: 'POLISH', isActive: true },
    { id: 179, code: 'PT', description: 'PORTUGEES', isActive: true },
    { id: 180, code: 'PR', description: 'PUERTO RICO', isActive: true },
    { id: 181, code: 'QA', description: 'QATARI', isActive: true },
    { id: 182, code: 'RE', description: 'REUNION', isActive: true },
    { id: 183, code: 'RO', description: 'ROMANIAN', isActive: true },
    { id: 184, code: 'RU', description: 'RUSSIAN', isActive: true },
    { id: 185, code: 'RW', description: 'RWANDA', isActive: true },
    { id: 186, code: 'BL', description: 'SAINT BARTHELEMY', isActive: true },
    { id: 187, code: 'SH', description: 'SAINT HELENA', isActive: true },
    { id: 188, code: 'KN', description: 'SAINT KITTS AND NEVIS', isActive: true },
    { id: 189, code: 'LC', description: 'SAINT LUCIA', isActive: true },
    { id: 190, code: 'MF', description: 'SAINT MARTIN', isActive: true },
    { id: 191, code: 'PM', description: 'SAINT PIERRE AND MIQUELON', isActive: true },
    { id: 192, code: 'VC', description: 'SAINT VINCENT AND THE GRENADINES', isActive: true },
    { id: 193, code: 'WS', description: 'SAMOA', isActive: true },
    { id: 194, code: 'SM', description: 'SAN MARINO', isActive: true },
    { id: 195, code: 'ST', description: 'SAO TOME AND PRINCIPE', isActive: true },
    { id: 196, code: 'SA', description: 'SAUDI ARABIAN', isActive: true },
    { id: 197, code: 'SN', description: 'SENEGALESE', isActive: true },
    { id: 198, code: 'RS', description: 'SERBIAN', isActive: true },
    { id: 199, code: 'SC', description: 'SEYCHELLOIS', isActive: true },
    { id: 200, code: 'SL', description: 'SIERRA LEONE', isActive: true },
    { id: 201, code: 'SG', description: 'SINGAPOREAN', isActive: true },
    { id: 202, code: 'SK', description: 'SLOVAKIAN', isActive: true },
    { id: 203, code: 'SI', description: 'SLOVENIA', isActive: true },
    { id: 204, code: 'SB', description: 'SOLOMON ISLANDS', isActive: true },
    { id: 205, code: 'SO', description: 'SOMALI', isActive: true },
    { id: 206, code: 'ZA', description: 'SOUTH AFRICAN', isActive: true },
    { id: 207, code: 'GS', description: 'SOUTH GEORGIA AND THE SOUTH SANDWICH ISLANDS', isActive: true },
    { id: 208, code: 'ES', description: 'SPAIN', isActive: true },
    { id: 209, code: 'SP', description: 'SPANISH', isActive: true },
    { id: 210, code: 'LK', description: 'SRI LANKAN', isActive: true },
    { id: 211, code: 'SD', description: 'SUDAN', isActive: true },
    { id: 212, code: 'SR', description: 'SURINAME', isActive: true },
    { id: 213, code: 'SJ', description: 'SVALBARD AND JAN MAYEN', isActive: true },
    { id: 214, code: 'SE', description: 'SWEDISH', isActive: true },
    { id: 215, code: 'SZ', description: 'SWITZERLAND', isActive: true },
    { id: 216, code: 'SY', description: 'SYRIAN ARAB REPUBLIC', isActive: true },
    { id: 217, code: 'TW', description: 'TAIWANESE', isActive: true },
    { id: 218, code: 'TJ', description: 'TAJIKISTAN', isActive: true },
    { id: 219, code: 'TZ', description: 'TANZANIAN', isActive: true },
    { id: 220, code: 'TH', description: 'THAI', isActive: true },
    { id: 221, code: 'TL', description: 'TIMOR-LESTE', isActive: true },
    { id: 222, code: 'TG', description: 'TOGO', isActive: true },
    { id: 223, code: 'TK', description: 'TOKELAU', isActive: true },
    { id: 224, code: 'TO', description: 'TONGA', isActive: true },
    { id: 225, code: 'TT', description: 'TRINIDAD AND TOBAGO', isActive: true },
    { id: 226, code: 'TN', description: 'TUNISIAN', isActive: true },
    { id: 227, code: 'TR', description: 'TURKISH', isActive: true },
    { id: 228, code: 'TM', description: 'TURKMENISTAN', isActive: true },
    { id: 229, code: 'TC', description: 'TURKS AND CAICOS ISLANDS', isActive: true },
    { id: 230, code: 'TV', description: 'TUVALU', isActive: true },
    { id: 231, code: 'UG', description: 'UGANDAN', isActive: true },
    { id: 232, code: 'UA', description: 'UKRAINIAN', isActive: true },
    { id: 233, code: 'UM', description: 'UNITED STATES MINOR OUTLYING ISLANDS', isActive: true },
    { id: 234, code: 'UY', description: 'URUGUAYAN', isActive: true },
    { id: 235, code: 'UZ', description: 'UZBEKISTANI', isActive: true },
    { id: 236, code: 'VU', description: 'VANUATU', isActive: true },
    { id: 237, code: 'VE', description: 'VENEZUELAN', isActive: true },
    { id: 238, code: 'VN', description: 'VIETNAMESE', isActive: true },
    { id: 239, code: 'VG', description: 'VIRGIN ISLANDS, BRITISH', isActive: true },
    { id: 240, code: 'VI', description: 'VIRGIN ISLANDS, U.S', isActive: true },
    { id: 241, code: 'WF', description: 'WALLIS AND FUTUNA', isActive: true },
    { id: 242, code: 'EH', description: 'WESTERN SAHARA', isActive: true },
    { id: 243, code: 'YE', description: 'YEMENI', isActive: true },
    { id: 244, code: 'ZM', description: 'ZAMBIAN', isActive: true },
    { id: 245, code: 'ZW', description: 'ZIMBABWEAN', isActive: true },
    { id: 246, code: 'VANI', description: 'VANITHA', isActive: true },
    { id: 247, code: 'BURMESE', description: 'BURMESE', isActive: true },
  ]);

  const [activeTab, setActiveTab] = useState<'listing' | 'create'>('listing');
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    code: '',
    description: '',
    isActive: true,
  });

  // Filter nationalities based on search
  const filteredNationalities = nationalities.filter((nationality) =>
    nationality.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    nationality.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handlers
  const handleInputChange = (field: keyof typeof formData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNew = () => {
    setIsEditMode(false);
    setSelectedId(null);
    setFormData({ code: '', description: '', isActive: true });
    setActiveTab('create');
  };

  const handleEdit = (nationality: Nationality) => {
    setIsEditMode(true);
    setSelectedId(nationality.id);
    setFormData({
      code: nationality.code,
      description: nationality.description,
      isActive: nationality.isActive,
    });
    setActiveTab('create');
  };

  const handleRowClick = (nationality: Nationality) => {
    handleEdit(nationality);
  };

  const handleSave = () => {
    if (!formData.code.trim()) {
      toast.error('Please enter a nationality code');
      return;
    }

    if (!formData.description.trim()) {
      toast.error('Please enter a nationality description');
      return;
    }

    if (isEditMode && selectedId !== null) {
      // Update existing
      setNationalities((prev) =>
        prev.map((nationality) =>
          nationality.id === selectedId
            ? { ...nationality, code: formData.code, description: formData.description, isActive: formData.isActive }
            : nationality
        )
      );
      toast.success('Nationality updated successfully');
    } else {
      // Create new
      const newNationality: Nationality = {
        id: Math.max(...nationalities.map((n) => n.id), 0) + 1,
        code: formData.code,
        description: formData.description,
        isActive: formData.isActive,
      };
      setNationalities((prev) => [...prev, newNationality]);
      toast.success('Nationality created successfully');
    }

    handleClear();
    setActiveTab('listing');
  };

  const handleDelete = () => {
    if (selectedId === null) return;

    if (window.confirm('Are you sure you want to delete this nationality?')) {
      setNationalities((prev) => prev.filter((nationality) => nationality.id !== selectedId));
      toast.success('Nationality deleted successfully');
      handleClear();
      setActiveTab('listing');
    }
  };

  const handleClear = () => {
    setFormData({ code: '', description: '', isActive: true });
    setIsEditMode(false);
    setSelectedId(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1">Nationality</h1>
          <p className="text-muted-foreground">
            Manage nationality master data
          </p>
        </div>

        {/* Main Content */}
        <Card className="shadow-lg">
          {activeTab === 'listing' ? (
            <div className="p-6">
              <div className="space-y-4">
                {/* Search and Actions */}
                <div className="flex items-center justify-between">
                  <div className="relative w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by code or description..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button
                    onClick={handleNew}
                    className="gap-2 bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                    New Nationality
                  </Button>
                </div>

                {/* Table */}
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-20">S.No.</TableHead>
                        <TableHead className="w-32">Code</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="w-32 text-center">Active</TableHead>
                        <TableHead className="w-32 text-center">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredNationalities.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                            No nationalities found
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredNationalities.map((nationality, index) => (
                          <TableRow
                            key={nationality.id}
                            className="cursor-pointer hover:bg-gray-50 transition-colors"
                            onClick={() => handleRowClick(nationality)}
                          >
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{nationality.code}</TableCell>
                            <TableCell>{nationality.description}</TableCell>
                            <TableCell className="text-center">
                              <Badge
                                variant={nationality.isActive ? 'default' : 'secondary'}
                                className={nationality.isActive ? 'bg-green-600' : ''}
                              >
                                {nationality.isActive ? 'Active' : 'Inactive'}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEdit(nationality);
                                  }}
                                  className="h-8 w-8"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedId(nationality.id);
                                    if (window.confirm('Are you sure you want to delete this nationality?')) {
                                      setNationalities((prev) => prev.filter((n) => n.id !== nationality.id));
                                      toast.success('Nationality deleted successfully');
                                    }
                                  }}
                                  className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>

                {/* Summary */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div>
                    Showing {filteredNationalities.length} of {nationalities.length} nationalities
                  </div>
                  {searchQuery && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSearchQuery('')}
                    >
                      Clear Search
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6">
              <div className="max-w-2xl mx-auto">
                <div className="space-y-6">
                  {/* Form Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg">
                        {isEditMode ? 'Edit Nationality' : 'Create New Nationality'}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {isEditMode
                          ? 'Update the nationality information below'
                          : 'Enter the details for the new nationality'}
                      </p>
                    </div>
                    {isEditMode && selectedId && (
                      <Badge variant="secondary">
                        Editing ID: {selectedId}
                      </Badge>
                    )}
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
                    {/* Code */}
                    <div className="space-y-2">
                      <Label htmlFor="code" className="text-sm">
                        Code <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="code"
                        value={formData.code}
                        onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())}
                        placeholder="ENTER CODE"
                        className="uppercase"
                      />
                      <p className="text-xs text-muted-foreground">
                        Enter the nationality code (e.g., SG, US, IN)
                      </p>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-sm">
                        Description <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="description"
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value.toUpperCase())}
                        placeholder="ENTER DESCRIPTION"
                        className="uppercase"
                      />
                      <p className="text-xs text-muted-foreground">
                        Enter the nationality description (e.g., SINGAPOREAN, AMERICAN, INDIAN)
                      </p>
                    </div>

                    {/* Active Status */}
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="active" className="text-sm">
                          Active ?
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          Set whether this nationality is currently active
                        </p>
                      </div>
                      <Switch
                        id="active"
                        checked={formData.isActive}
                        onCheckedChange={(checked) => handleInputChange('isActive', checked)}
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <Button
                      variant="outline"
                      onClick={() => {
                        handleClear();
                        setActiveTab('listing');
                      }}
                      className="gap-2"
                    >
                      <XIcon className="w-4 h-4" />
                      Exit
                    </Button>
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        onClick={handleNew}
                        className="gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        New
                      </Button>
                      {isEditMode && (
                        <Button
                          variant="destructive"
                          onClick={handleDelete}
                          className="gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </Button>
                      )}
                      <Button
                        onClick={handleSave}
                        className="gap-2 bg-blue-600 hover:bg-blue-700 min-w-[120px]"
                      >
                        <Save className="w-4 h-4" />
                        Save
                      </Button>
                    </div>
                  </div>

                  {/* Helper Info */}
                  {!isEditMode && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-900">
                        <strong>Tip:</strong> Nationality data is used to classify customers based on their 
                        citizenship for compliance and reporting purposes.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
