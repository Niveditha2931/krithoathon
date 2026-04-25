# Clinical Data Schema Implementation

## Overview

The system now captures comprehensive clinical risk factors and symptoms for oral cancer screening, following the schema you provided.

## Clinical Data Fields

### Risk Factors (Yes/No toggles)
1. **Tobacco Use** - Current or prior smoking/chewing
2. **Alcohol Consumption** - Frequent or heavy consumption
3. **HPV Infection** - Human Papillomavirus status
4. **Betel Quid Use** - Betel nut chewing habit
5. **Chronic Sun Exposure** - Prolonged sun exposure to lips
6. **Poor Oral Hygiene** - Inadequate oral care
7. **Family History of Cancer** - Genetic predisposition
8. **Compromised Immune System** - Weakened immunity

### Diet Assessment
- **Fruits & Vegetables Intake**: High / Medium / Low

### Clinical Symptoms (Yes/No toggles)
1. **Oral Lesions** - Presence of lesions
2. **Unexplained Bleeding** - Bleeding without cause
3. **Difficulty Swallowing** - Dysphagia
4. **White or Red Patches in Mouth** - Leukoplakia or erythroplakia

### Lesion Details (if applicable)
- **Site**: Tongue, Floor of Mouth, Buccal Mucosa, Gingiva, Palate, Lip
- **Size**: 1-50 mm (slider)
- **Duration**: < 2 weeks, 2-4 weeks, 1-3 months, > 3 months
- **Additional Flags**: Pain, Bleeding, Lymph Nodes (Yes/No)

## Database Schema

### Patient Table Fields

```sql
-- Profile
patientId       TEXT
name            TEXT
age             INTEGER
gender          TEXT
phone           TEXT

-- Risk Factors
tobaccoUse              BOOLEAN DEFAULT false
alcoholConsumption      BOOLEAN DEFAULT false
hpvInfection            BOOLEAN DEFAULT false
betelQuidUse            BOOLEAN DEFAULT false
chronicSunExposure      BOOLEAN DEFAULT false
poorOralHygiene         BOOLEAN DEFAULT false
dietFruitsVegetables    TEXT    -- 'High', 'Medium', 'Low'
familyHistoryCancer     BOOLEAN DEFAULT false
compromisedImmuneSystem BOOLEAN DEFAULT false

-- Symptoms
oralLesions             BOOLEAN DEFAULT false
unexplainedBleeding     BOOLEAN DEFAULT false
difficultySwallowing    BOOLEAN DEFAULT false
whiteRedPatches         BOOLEAN DEFAULT false

-- Lesion Details
lesionSite              TEXT
lesionSize              INTEGER -- in mm
lesionDuration          TEXT
painPresent             BOOLEAN DEFAULT false
bleedingPresent         BOOLEAN DEFAULT false
lymphNodes              BOOLEAN DEFAULT false

-- Additional Data
genomicData             TEXT    -- JSON string
imageUrl                TEXT
risk                    INTEGER
status                  TEXT
createdAt               TIMESTAMP
doctorId                TEXT
```

## User Interface

### Step 2: Clinical Assessment

The clinical data collection is organized into sections:

1. **Risk Factors Section**
   - 8 toggle buttons with Yes/No indicators
   - Visual feedback with color coding
   - Icons for each risk factor

2. **Diet Assessment**
   - 3 buttons: High, Medium, Low
   - Single selection

3. **Clinical Symptoms**
   - 4 toggle buttons with Yes/No indicators
   - Amber color coding for symptoms

4. **Lesion Details** (collapsible section)
   - Site selection (6 options)
   - Size slider (1-50 mm)
   - Duration dropdown
   - Additional flags (Pain, Bleeding, Lymph Nodes)

## API Endpoints

### Create Patient with Clinical Data

```http
POST /api/patients
Authorization: Bearer <token>
Content-Type: application/json

{
  "patientId": "P-0042",
  "name": "John Doe",
  "age": 52,
  "gender": "Male",
  "phone": "+91 XXXXX XXXXX",
  
  // Risk factors
  "tobaccoUse": true,
  "alcoholConsumption": true,
  "hpvInfection": false,
  "betelQuidUse": false,
  "chronicSunExposure": false,
  "poorOralHygiene": true,
  "dietFruitsVegetables": "High",
  "familyHistoryCancer": false,
  "compromisedImmuneSystem": false,
  
  // Symptoms
  "oralLesions": true,
  "unexplainedBleeding": false,
  "difficultySwallowing": false,
  "whiteRedPatches": false,
  
  // Lesion details
  "lesionSite": "Tongue",
  "lesionSize": 15,
  "lesionDuration": "2-4 weeks",
  "painPresent": false,
  "bleedingPresent": false,
  "lymphNodes": false,
  
  // Genomic data
  "genomicData": {
    "TP53": "Positive",
    "CDKN2A": "Negative",
    ...
  },
  
  // Image
  "imageUrl": "blob:...",
  
  // Metadata
  "risk": 0,
  "status": "Review"
}
```

### Get Patient with Clinical Data

```http
GET /api/patients/:id
Authorization: Bearer <token>
```

Returns complete patient record including all clinical fields.

### Get All Patients

```http
GET /api/patients
Authorization: Bearer <token>
```

Returns array of all patients for the logged-in doctor.

## Data Flow

1. **User fills Step 1**: Profile data (name, age, gender, phone)
2. **User fills Step 2**: Clinical assessment
   - Toggles risk factors (Yes/No)
   - Selects diet level
   - Toggles symptoms (Yes/No)
   - Fills lesion details if applicable
3. **User fills Step 3**: Genomic data
4. **User fills Step 4**: Image upload
5. **User reviews Step 5**: Summary of all data
6. **User clicks "Run Analysis"**:
   - Data is validated
   - POST request to `/api/patients`
   - Patient record created in database
   - Navigate to processing page

## Review Screen (Step 5)

Shows summary cards:
- **Patient Profile**: Name, ID, Age, Gender
- **Risk Factors**: Count of identified factors + diet level
- **Clinical Symptoms**: Count of present symptoms
- **Lesion Details**: Site, size, duration
- **Genomic Signals**: Count of positive markers
- **Imaging**: Attachment status

## Database Migration

Migration file created: `20260425000001_add_clinical_fields/migration.sql`

Applied using:
```bash
cd oral-cancer-ai/server
npx prisma db push
```

## Testing

1. Start the servers:
   ```bash
   # Terminal 1: Auth server
   cd oral-cancer-ai/server
   npm start
   
   # Terminal 2: Frontend
   cd oral-cancer-ai
   npm run dev
   ```

2. Navigate to New Analysis page
3. Fill in all steps with clinical data
4. Review and submit
5. Check database to verify data was saved

## Example Data

```javascript
{
  name: "Rahul Mehta",
  age: 52,
  gender: "Male",
  tobaccoUse: true,
  alcoholConsumption: true,
  poorOralHygiene: true,
  dietFruitsVegetables: "Low",
  oralLesions: true,
  lesionSite: "Tongue",
  lesionSize: 15,
  lesionDuration: "2-4 weeks"
}
```

## Benefits

1. **Comprehensive Data Collection**: Captures all relevant risk factors and symptoms
2. **Structured Format**: Consistent Yes/No toggles for easy analysis
3. **Database Storage**: All data persisted for future reference
4. **Visual Feedback**: Clear UI indicators for selected options
5. **Validation**: Review step ensures data completeness
6. **API Integration**: Ready for ML model consumption

## Next Steps

1. ✅ Database schema updated
2. ✅ UI components created
3. ✅ API endpoints implemented
4. ✅ Data flow connected
5. 🔄 Integrate with ML prediction model
6. 🔄 Add data validation rules
7. 🔄 Implement risk score calculation
8. 🔄 Add export functionality
