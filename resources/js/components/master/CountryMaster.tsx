import React, { useState } from 'react';
import { Search, Edit, Trash2, Plus } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { toast } from 'sonner';

export interface Country {
  id: number;
  name: string;
  status: 'Active' | 'Inactive';
  currency?: string;
}

export const countriesData: Country[] = [
  { id: 1, name: 'AFGHANISTAN', status: 'Active' },
  { id: 2, name: 'ALBANIA', status: 'Active' },
  { id: 3, name: 'ALGERIA', status: 'Active' },
  { id: 4, name: 'AMERICAN SAMOA', status: 'Active' },
  { id: 5, name: 'ANDORRA', status: 'Active' },
  { id: 6, name: 'ANGOLA', status: 'Active' },
  { id: 7, name: 'ANGUILLA', status: 'Active' },
  { id: 8, name: 'ANTARCTICA', status: 'Active' },
  { id: 9, name: 'ANTIGUA AND BARBUDA', status: 'Active' },
  { id: 10, name: 'ARGENTINA', status: 'Active' },
  { id: 11, name: 'ARMENIA', status: 'Active' },
  { id: 12, name: 'ARUBA', status: 'Active' },
  { id: 13, name: 'AUSTRALIA', status: 'Active' },
  { id: 14, name: 'AUSTRIA', status: 'Active' },
  { id: 15, name: 'AZERBAIJAN', status: 'Active' },
  { id: 16, name: 'BAHAMAS', status: 'Active' },
  { id: 17, name: 'BAHRAIN', status: 'Active' },
  { id: 18, name: 'BANGLADESH', status: 'Active' },
  { id: 19, name: 'BARBADOS', status: 'Active' },
  { id: 20, name: 'BELARUS', status: 'Active' },
  { id: 21, name: 'BELGIUM', status: 'Active' },
  { id: 22, name: 'BELIZE', status: 'Active' },
  { id: 23, name: 'BENIN', status: 'Active' },
  { id: 24, name: 'BERMUDA', status: 'Active' },
  { id: 25, name: 'BHUTAN', status: 'Active' },
  { id: 26, name: 'BOLIVIA', status: 'Active' },
  { id: 27, name: 'BOSNIA AND HERZEGOVINA', status: 'Active' },
  { id: 28, name: 'BOTSWANA', status: 'Active' },
  { id: 29, name: 'BOUVET ISLAND', status: 'Active' },
  { id: 30, name: 'BRAZIL', status: 'Active' },
  { id: 31, name: 'BRITISH INDIAN OCEAN TERRITORY', status: 'Active' },
  { id: 32, name: 'BRUNEI DARUSSALAM', status: 'Active' },
  { id: 33, name: 'BULGARIA', status: 'Active' },
  { id: 34, name: 'BURKINA FASO', status: 'Active' },
  { id: 35, name: 'BURUNDI', status: 'Active' },
  { id: 36, name: 'CAMBODIA', status: 'Active' },
  { id: 37, name: 'CAMEROON', status: 'Active' },
  { id: 38, name: 'CANADA', status: 'Active' },
  { id: 39, name: 'CAPE VERDE', status: 'Active' },
  { id: 40, name: 'CAYMAN ISLANDS', status: 'Active' },
  { id: 41, name: 'CENTRAL AFRICAN REPUBLIC', status: 'Active' },
  { id: 42, name: 'CHILE', status: 'Active' },
  { id: 43, name: 'CHRISTMAS ISLAND', status: 'Active' },
  { id: 44, name: 'COCOS(KEELING) ISLANDS', status: 'Active' },
  { id: 45, name: 'COLOMBIA', status: 'Active' },
  { id: 46, name: 'COMOROS', status: 'Active' },
  { id: 47, name: 'COOK ISLANDS', status: 'Active' },
  { id: 48, name: 'COSTA RICA', status: 'Active' },
  { id: 49, name: 'COTE DIVOIRE', status: 'Active' },
  { id: 50, name: 'CROATIA', status: 'Active' },
  { id: 51, name: 'CUBA', status: 'Active' },
  { id: 52, name: 'CYPRUS', status: 'Active' },
  { id: 53, name: 'CZECH REPUBLIC', status: 'Active' },
  { id: 54, name: 'DENMARK', status: 'Active' },
  { id: 55, name: 'DJIBOUTI', status: 'Active' },
  { id: 56, name: 'DOMINICA', status: 'Active' },
  { id: 57, name: 'DOMINICAN REPUBLIC', status: 'Active' },
  { id: 58, name: 'ECUADOR', status: 'Active' },
  { id: 59, name: 'EGYPT', status: 'Active' },
  { id: 60, name: 'EL SALVADOR', status: 'Active' },
  { id: 61, name: 'EQUATORIAL GUINEA', status: 'Active' },
  { id: 62, name: 'ERITREA', status: 'Active' },
  { id: 63, name: 'ESTONIA', status: 'Active' },
  { id: 64, name: 'ETHIOPIA', status: 'Active' },
  { id: 65, name: 'FALKLAND ISLANDS(MALVINAS)', status: 'Active' },
  { id: 66, name: 'FAROE ISLANDS', status: 'Active' },
  { id: 67, name: 'FIJI', status: 'Active' },
  { id: 68, name: 'FINLAND', status: 'Active' },
  { id: 69, name: 'FRANCE', status: 'Active' },
  { id: 70, name: 'FRENCH GUIANA', status: 'Active' },
  { id: 71, name: 'FRENCH POLYNESIA', status: 'Active' },
  { id: 72, name: 'FRENCH SOUTHERN TERRITORIES', status: 'Active' },
  { id: 73, name: 'GABON', status: 'Active' },
  { id: 74, name: 'GAMBIA', status: 'Active' },
  { id: 75, name: 'GEORGIA', status: 'Active' },
  { id: 76, name: 'GERMANY', status: 'Active' },
  { id: 77, name: 'GHANA', status: 'Active' },
  { id: 78, name: 'GIBRALTAR', status: 'Active' },
  { id: 79, name: 'GREECE', status: 'Active' },
  { id: 80, name: 'GREENLAND', status: 'Active' },
  { id: 81, name: 'GRENADA', status: 'Active' },
  { id: 82, name: 'GUADELOUPE', status: 'Active' },
  { id: 83, name: 'GUAM', status: 'Active' },
  { id: 84, name: 'GUATEMALA', status: 'Active' },
  { id: 85, name: 'GUINEA', status: 'Active' },
  { id: 86, name: 'GUINEA-BISSAU', status: 'Active' },
  { id: 87, name: 'GUYANA', status: 'Active' },
  { id: 88, name: 'HAITI', status: 'Active' },
  { id: 89, name: 'HEARD ISLAND AND MCDONALD ISLANDS', status: 'Active' },
  { id: 90, name: 'HONDURAS', status: 'Active' },
  { id: 91, name: 'HONG KONG SAR', status: 'Active' },
  { id: 92, name: 'HUNGARY', status: 'Active' },
  { id: 93, name: 'ICELAND', status: 'Active' },
  { id: 94, name: 'INDIA', status: 'Active' },
  { id: 95, name: 'INDONESIA', status: 'Active' },
  { id: 96, name: 'IRAN,ISLAMIC REPUBLIC OF', status: 'Active' },
  { id: 97, name: 'IRAQ', status: 'Active' },
  { id: 98, name: 'IRELAND', status: 'Active' },
  { id: 99, name: 'ISLE OF MAN', status: 'Active' },
  { id: 100, name: 'ISRAEL', status: 'Active' },
  { id: 101, name: 'ITALY', status: 'Active' },
  { id: 102, name: 'JAMAICA', status: 'Active' },
  { id: 103, name: 'JAPAN', status: 'Active' },
  { id: 104, name: 'JERSEY', status: 'Active' },
  { id: 105, name: 'JORDAN', status: 'Active' },
  { id: 106, name: 'KENYA', status: 'Active' },
  { id: 107, name: 'KIRIBATI', status: 'Active' },
  { id: 108, name: 'KOREA,REPUBLIC OF', status: 'Active' },
  { id: 109, name: 'KUWAIT', status: 'Active' },
  { id: 110, name: 'KYRGYZSTAN', status: 'Active' },
  { id: 111, name: 'LAO PEOPLE\'S DEMOCRATIC REPUBLIC', status: 'Active' },
  { id: 112, name: 'LATVIA', status: 'Active' },
  { id: 113, name: 'LEBANON', status: 'Active' },
  { id: 114, name: 'LESOTHO', status: 'Active' },
  { id: 115, name: 'LIBERIA', status: 'Active' },
  { id: 116, name: 'LIECHTENSTEIN', status: 'Active' },
  { id: 117, name: 'LITHUANIA', status: 'Active' },
  { id: 118, name: 'LUXEMBOURG', status: 'Active' },
  { id: 119, name: 'MACAU', status: 'Active' },
  { id: 120, name: 'MACEDONIA,THE FORMER YUGOSLAV REPUBLIC OF', status: 'Active' },
  { id: 121, name: 'MADAGASCAR', status: 'Active' },
  { id: 122, name: 'MAINLAND CHINA', status: 'Active' },
  { id: 123, name: 'MALAWI', status: 'Active' },
  { id: 124, name: 'MALAYSIA', status: 'Active' },
  { id: 125, name: 'MALDIVES', status: 'Active' },
  { id: 126, name: 'MALI', status: 'Active' },
  { id: 127, name: 'MALTA', status: 'Active' },
  { id: 128, name: 'MARSHALL ISLANDS', status: 'Active' },
  { id: 129, name: 'MARTINIQUE', status: 'Active' },
  { id: 130, name: 'MAURITANIA', status: 'Active' },
  { id: 131, name: 'MAURITIUS', status: 'Active' },
  { id: 132, name: 'MAYOTTE', status: 'Active' },
  { id: 133, name: 'MEXICO', status: 'Active' },
  { id: 134, name: 'MICRONESIA,FEDERATED STATES OF', status: 'Active' },
  { id: 135, name: 'MOLDOVA, REPUBLIC OF', status: 'Active' },
  { id: 136, name: 'MOLDOVA,REPUBLIC OF', status: 'Active' },
  { id: 137, name: 'MONACO', status: 'Active' },
  { id: 138, name: 'MONGOLIA', status: 'Active' },
  { id: 139, name: 'MONTSERRAT', status: 'Active' },
  { id: 140, name: 'MOROCCO', status: 'Active' },
  { id: 141, name: 'MOZAMBIQUE', status: 'Active' },
  { id: 142, name: 'MYANMAR', status: 'Active' },
  { id: 143, name: 'NAMIBIA', status: 'Active' },
  { id: 144, name: 'NAURU', status: 'Active' },
  { id: 145, name: 'NEPAL', status: 'Active' },
  { id: 146, name: 'NETHERLANDS', status: 'Active' },
  { id: 147, name: 'NETHERLANDS ANTILLES', status: 'Active' },
  { id: 148, name: 'NEW CALEDONIA', status: 'Active' },
  { id: 149, name: 'NEW ZEALAND', status: 'Active' },
  { id: 150, name: 'NICARAGUA', status: 'Active' },
  { id: 151, name: 'NIGER', status: 'Active' },
  { id: 152, name: 'NIGERIA', status: 'Active' },
  { id: 153, name: 'NIUE', status: 'Active' },
  { id: 154, name: 'NORFOLK ISLAND', status: 'Active' },
  { id: 155, name: 'NORTHERN MARIANA ISLANDS', status: 'Active' },
  { id: 156, name: 'NORWAY', status: 'Active' },
  { id: 157, name: 'OMAN', status: 'Active' },
  { id: 158, name: 'PAKISTAN', status: 'Active' },
  { id: 159, name: 'PALAU', status: 'Active' },
  { id: 160, name: 'PANAMA', status: 'Active' },
  { id: 161, name: 'PAPUA NEW GUINEA', status: 'Active' },
  { id: 162, name: 'PARAGUAY', status: 'Active' },
  { id: 163, name: 'PERU', status: 'Active' },
  { id: 164, name: 'PHILIPPINES', status: 'Active' },
  { id: 165, name: 'PITCAIRN ISLANDS', status: 'Active' },
  { id: 166, name: 'POLAND', status: 'Active' },
  { id: 167, name: 'PORTUGAL', status: 'Active' },
  { id: 168, name: 'PUERTO RICO', status: 'Active' },
  { id: 169, name: 'QATAR', status: 'Active' },
  { id: 170, name: 'REPUBLIC OF CONGO', status: 'Active' },
  { id: 171, name: 'REUNION', status: 'Active' },
  { id: 172, name: 'ROMANIA', status: 'Active' },
  { id: 173, name: 'RUSSIAN FEDERATION', status: 'Active' },
  { id: 174, name: 'RWANDA', status: 'Active' },
  { id: 175, name: 'SAINT KITTS AND NEVIS', status: 'Active' },
  { id: 176, name: 'SAINT LUCIA', status: 'Active' },
  { id: 177, name: 'SAINT VINCENT AND THE GRENADINES', status: 'Active' },
  { id: 178, name: 'SAMOA', status: 'Active' },
  { id: 179, name: 'SAN MARINO', status: 'Active' },
  { id: 180, name: 'SAO TOME AND PRINCIPE', status: 'Active' },
  { id: 181, name: 'SAUDI ARABIA', status: 'Active' },
  { id: 182, name: 'SENEGAL', status: 'Active' },
  { id: 183, name: 'SEYCHELLES', status: 'Active' },
  { id: 184, name: 'SIERRA LEONE', status: 'Active' },
  { id: 185, name: 'SINGAPORE', status: 'Active' },
  { id: 186, name: 'SLOVAKIA', status: 'Active' },
  { id: 187, name: 'SLOVENIA', status: 'Active' },
  { id: 188, name: 'SOLOMON ISLANDS', status: 'Active' },
  { id: 189, name: 'SOMALIA', status: 'Active' },
  { id: 190, name: 'SOUTH AFRICA', status: 'Active' },
  { id: 191, name: 'SOUTH GEORGIA AND THE SOUTH SANDWICH ISLANDS', status: 'Active' },
  { id: 192, name: 'SPAIN', status: 'Active' },
  { id: 193, name: 'SRI LANKA', status: 'Active' },
  { id: 194, name: 'SUDAN', status: 'Active' },
  { id: 195, name: 'SURINAME', status: 'Active' },
  { id: 196, name: 'SVALBARD AND JAN MAYEN ISLANDS', status: 'Active' },
  { id: 197, name: 'SWAZILAND', status: 'Active' },
  { id: 198, name: 'SWEDEN', status: 'Active' },
  { id: 199, name: 'SWITZERLAND', status: 'Active' },
  { id: 200, name: 'SYRIAN ARAB REPUBLIC', status: 'Active' },
  { id: 201, name: 'TAIWAN REGION', status: 'Active' },
  { id: 202, name: 'TAJIKISTAN', status: 'Active' },
  { id: 203, name: 'TANZANIA,UNITED REPUBLIC OF', status: 'Active' },
  { id: 204, name: 'THAILAND', status: 'Active' },
  { id: 205, name: 'TIMOR-LESTE', status: 'Active' },
  { id: 206, name: 'TOGO', status: 'Active' },
  { id: 207, name: 'TOKELAU', status: 'Active' },
  { id: 208, name: 'TONGA', status: 'Active' },
  { id: 209, name: 'TRINIDAD AND TOBAGO', status: 'Active' },
  { id: 210, name: 'TUNISIA', status: 'Active' },
  { id: 211, name: 'TURKEY', status: 'Active' },
  { id: 212, name: 'TURKMENISTAN', status: 'Active' },
  { id: 213, name: 'TURKS AND CAICOS ISLANDS', status: 'Active' },
  { id: 214, name: 'TUVALU', status: 'Active' },
  { id: 215, name: 'UGANDA', status: 'Active' },
  { id: 216, name: 'UKRAINE', status: 'Active' },
  { id: 217, name: 'UNITED ARAB EMIRATES', status: 'Active' },
  { id: 218, name: 'UNITED KINGDOM', status: 'Active' },
  { id: 219, name: 'UNITED STATES', status: 'Active' },
  { id: 220, name: 'UNITED STATES MINOR OUTLYING ISLANDS', status: 'Active' },
  { id: 221, name: 'URUGUAY', status: 'Active' },
  { id: 222, name: 'UZBEKISTAN', status: 'Active' },
  { id: 223, name: 'VANUATU', status: 'Active' },
  { id: 224, name: 'VENEZUELA', status: 'Active' },
  { id: 225, name: 'VIETNAM', status: 'Active' },
  { id: 226, name: 'VIRGIN ISLANDS,BRITISH', status: 'Active' },
  { id: 227, name: 'VIRGIN ISLANDS,U.S.', status: 'Active' },
  { id: 228, name: 'WALLIS AND FUTUNA ISLANDS', status: 'Active' },
  { id: 229, name: 'WESTERN SAHARA', status: 'Active' },
  { id: 230, name: 'YEMEN', status: 'Active' },
  { id: 231, name: 'ZAMBIA', status: 'Active' },
  { id: 232, name: 'ZIMBABWE', status: 'Active' },
];

export function CountryMaster() {
  const [countries, setCountries] = useState<Country[]>(countriesData);
  const [filteredCountries, setFilteredCountries] = useState<Country[]>(countriesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    status: 'Active' as 'Active' | 'Inactive',
    currency: '',
  });

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    if (value) {
      const filtered = countries.filter(country =>
        country.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredCountries(filtered);
    } else {
      setFilteredCountries(countries);
    }
  };

  const handleEdit = (country: Country) => {
    setSelectedCountry(country);
    setFormData({
      name: country.name,
      status: country.status,
      currency: country.currency || '',
    });
    setShowForm(true);
  };

  const handleDelete = (country: Country) => {
    const updatedCountries = countries.filter(c => c.id !== country.id);
    setCountries(updatedCountries);
    setFilteredCountries(updatedCountries);
    toast.success('Country deleted successfully');
  };

  const handleUpdate = () => {
    if (!selectedCountry) return;

    const updatedCountries = countries.map(c =>
      c.id === selectedCountry.id
        ? { ...c, ...formData }
        : c
    );
    setCountries(updatedCountries);
    setFilteredCountries(updatedCountries);
    setShowForm(false);
    setSelectedCountry(null);
    resetForm();
    toast.success('Country updated successfully');
  };

  const handleCreate = () => {
    const newCountry: Country = {
      id: countries.length + 1,
      name: formData.name,
      status: formData.status,
      currency: formData.currency,
    };

    const updatedCountries = [...countries, newCountry];
    setCountries(updatedCountries);
    setFilteredCountries(updatedCountries);
    setShowForm(false);
    resetForm();
    toast.success('Country created successfully');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      status: 'Active',
      currency: '',
    });
    setSelectedCountry(null);
  };

  const handleCancel = () => {
    resetForm();
    setShowForm(false);
  };

  const handleNewCountry = () => {
    resetForm();
    setShowForm(true);
  };

  // Show form view when creating or updating
  if (showForm) {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-[800px] mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="mb-1 text-2xl font-semibold">
              {selectedCountry ? 'Update Country' : 'Add Country'}
            </h1>
            <p className="text-sm text-muted-foreground">
              {selectedCountry ? 'Update country information' : 'Add new country to the master list'}
            </p>
          </div>

          {/* Form Card */}
          <Card className="shadow-sm">
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="mb-2 block">
                    Country Name
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter country name"
                    className="bg-white border-gray-300"
                  />
                </div>

                <div>
                  <Label htmlFor="status" className="mb-2 block">
                    Status
                  </Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: 'Active' | 'Inactive') =>
                      setFormData({ ...formData, status: value })
                    }
                  >
                    <SelectTrigger className="bg-white border-gray-300">
                      <SelectValue placeholder="Select Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="currency" className="mb-2 block">
                    Currency
                  </Label>
                  <Select
                    value={formData.currency}
                    onValueChange={(value: string) => setFormData({ ...formData, currency: value })}
                  >
                    <SelectTrigger className="bg-white border-gray-300">
                      <SelectValue placeholder="Select Currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                      <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                      <SelectItem value="SGD">SGD - Singapore Dollar</SelectItem>
                      <SelectItem value="MYR">MYR - Malaysian Ringgit</SelectItem>
                      <SelectItem value="CNY">CNY - Chinese Yuan</SelectItem>
                      <SelectItem value="INR">INR - Indian Rupee</SelectItem>
                      <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                      <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4">
                  <Button
                    onClick={handleCancel}
                    variant="outline"
                    className="border-gray-300"
                  >
                    Cancel
                  </Button>
                  {selectedCountry ? (
                    <Button
                      onClick={handleUpdate}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Update Country
                    </Button>
                  ) : (
                    <Button
                      onClick={handleCreate}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Add Country
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // List view
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-1 text-2xl font-semibold">Country Master</h1>
          <p className="text-sm text-muted-foreground">
            Manage country configurations and definitions
          </p>
        </div>

        {/* Main Card */}
        <Card className="shadow-sm">
          <div className="p-6">
            {/* Search and Add Button */}
            <div className="flex items-center justify-between mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search by country..."
                  className="pl-10 bg-white border-gray-300"
                />
              </div>
              <Button
                onClick={handleNewCountry}
                className="bg-blue-600 hover:bg-blue-700 gap-2"
              >
                <Plus className="w-4 h-4" />
                New Country
              </Button>
            </div>

            {/* Table */}
            <div className="border border-gray-200 rounded-md overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="w-16">S.No</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCountries.map((country, index) => (
                    <TableRow key={country.id}>
                      <TableCell className="text-sm">{index + 1}</TableCell>
                      <TableCell className="text-sm">{country.name}</TableCell>
                      <TableCell className="text-sm">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs ${
                            country.status === 'Active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {country.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(country)}
                            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
                          >
                            <Edit className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={() => handleDelete(country)}
                            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Footer */}
            <div className="mt-4 text-sm text-muted-foreground">
              Showing {filteredCountries.length} of {countries.length} countries
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
