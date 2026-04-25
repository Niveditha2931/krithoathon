# Save & Next Feature Implementation

## Overview

The wizard now saves patient data to the database after each step, creating a draft record that gets updated as the user progresses through the form.

## How It Works

### Step-by-Step Data Saving

1. **Step 1 (Profile)**: User fills profile → Clicks "Save & Next"
   - Creates new patient record with status "Draft"
   - Stores patient ID for subsequent updates
   - Moves to Step 2

2. **Step 2 (Clinical)**: User fills clinical data → Clicks "Save & Next"
   - Updates existing patient record with clinical data
   - Status remains "Draft"
   - Moves to Step 3

3. **Step 3 (Genomic)**: User fills genomic data → Clicks "Save & Next"
   - Updates patient record with genomic data
   - Status remains "Draft"
   - Moves to Step 4

4. **Step 4 (Imaging)**: User uploads image → Clicks "Save & Next"
   - Updates patient record with image URL
   - Status remains "Draft"
   - Moves to Step 5

5. **Step 5 (Review)**: User reviews all data → Clicks "Run Analysis"
   - Final update to patient record
   - Status changes from "Draft" to "Review"
   - Navigates to processing page

## Benefits

### 1. Data Safety
- ✅ No data loss if user closes browser
- ✅ No data loss if user navigates away
- ✅ No data loss on network interruption

### 2. Resume Capability
- User can close and resume later
- Draft records can be loaded and continued
- Partial data is preserved

### 3. Better UX
- Clear feedback with "Saving..." indicator
- User knows data is being saved
- Confidence in data persistence

## Technical Implementation

### Backend API

#### Create Patient (POST /api/patients)
```javascript
POST /api/patients
Authorization: Bearer <token>

{
  "patientId": "P-1234567890",
  "name": "John Doe",
  "age": 52,
  "status": "Draft",  // Initial status
  ...
}

Response: { id: "uuid", ... }
```

#### Update Patient (PUT /api/patients/:id)
```javascript
PUT /api/patients/:id
Authorization: Bearer <token>

{
  "tobaccoUse": true,
  "alcoholConsumption": true,
  "status": "Draft",  // Still draft
  ...
}

Response: { id: "uuid", ... }
```

### Frontend Logic

```javascript
const [patientId, setPatientId] = useState(null);
const [isSaving, setSaving] = useState(false);

const savePatientData = async (currentStep) => {
  setSaving(true);
  
  const patientData = {
    // Collect all data from all steps
    ...profileData,
    ...clinData,
    ...genomData,
    ...imgData,
    status: currentStep === 5 ? 'Review' : 'Draft'
  };
  
  if (patientId) {
    // Update existing
    await PUT(`/api/patients/${patientId}`, patientData);
  } else {
    // Create new
    const response = await POST('/api/patients', patientData);
    setPatientId(response.id);
  }
  
  setSaving(false);
};

const next = async () => {
  if (step < 5) {
    await savePatientData(step);
    setStep(step + 1);
  } else {
    await savePatientData(5);
    navigate('/processing');
  }
};
```

## UI Changes

### Button States

**Steps 1-4:**
```
[Save & Next →]  // Normal state
[⟳ Saving...]   // Loading state
```

**Step 5:**
```
[✨ Run Analysis]  // Normal state
[⟳ Saving...]     // Loading state
```

### Visual Feedback

1. **Saving State**
   - Button shows spinning icon
   - Button text changes to "Saving..."
   - Button is disabled during save
   - Back button is disabled during save

2. **Success State**
   - Automatically moves to next step
   - No explicit success message (seamless)

3. **Error State**
   - Alert shown: "Failed to save data. Please try again."
   - User stays on current step
   - Can retry the save

## Database Schema

### Patient Status Field

```sql
status TEXT  -- Values: 'Draft', 'Review', 'Done'
```

- **Draft**: Patient record is incomplete (in progress)
- **Review**: Patient record is complete, awaiting review
- **Done**: Patient has been reviewed

## Error Handling

### Network Errors
```javascript
try {
  await savePatientData(step);
  setStep(step + 1);
} catch (error) {
  alert('Failed to save data. Please try again.');
  // User stays on current step
}
```

### Validation Errors
- Backend validates required fields
- Returns 400 with error message
- Frontend shows error to user

### Authentication Errors
- Token expired: Redirect to login
- No token: Redirect to login
- Invalid token: Show error message

## Future Enhancements

### 1. Auto-save
- Save data every 30 seconds automatically
- Show "Saved" indicator
- No need to click "Save & Next"

### 2. Draft Management
- List of draft patients in dashboard
- "Resume Draft" button
- Delete draft option

### 3. Offline Support
- Save to localStorage when offline
- Sync to server when online
- Conflict resolution

### 4. Validation
- Validate required fields before saving
- Show validation errors inline
- Prevent moving to next step if invalid

### 5. Progress Indicator
- Show percentage complete
- Highlight missing required fields
- Estimate time to complete

## Testing

### Test Scenario 1: Complete Flow
1. Fill Step 1 → Click "Save & Next"
2. Verify patient created in database with status "Draft"
3. Fill Step 2 → Click "Save & Next"
4. Verify patient updated with clinical data
5. Fill Step 3 → Click "Save & Next"
6. Verify patient updated with genomic data
7. Fill Step 4 → Click "Save & Next"
8. Verify patient updated with image
9. Review Step 5 → Click "Run Analysis"
10. Verify patient status changed to "Review"

### Test Scenario 2: Partial Completion
1. Fill Step 1 → Click "Save & Next"
2. Fill Step 2 → Close browser
3. Reopen browser → Check database
4. Verify patient exists with status "Draft"
5. Verify Step 1 and Step 2 data is saved

### Test Scenario 3: Network Error
1. Fill Step 1 → Disconnect network
2. Click "Save & Next"
3. Verify error message shown
4. Verify user stays on Step 1
5. Reconnect network → Click "Save & Next"
6. Verify save succeeds

### Test Scenario 4: Multiple Updates
1. Fill Step 1 → Click "Save & Next"
2. Go back to Step 1 → Change name
3. Click "Save & Next"
4. Verify patient name updated in database

## API Endpoints Summary

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | /api/patients | Create new patient | Yes |
| PUT | /api/patients/:id | Update patient | Yes |
| GET | /api/patients | List all patients | Yes |
| GET | /api/patients/:id | Get single patient | Yes |

## Status Flow

```
[User starts wizard]
        ↓
[Step 1: Save & Next] → CREATE patient (status: Draft)
        ↓
[Step 2: Save & Next] → UPDATE patient (status: Draft)
        ↓
[Step 3: Save & Next] → UPDATE patient (status: Draft)
        ↓
[Step 4: Save & Next] → UPDATE patient (status: Draft)
        ↓
[Step 5: Run Analysis] → UPDATE patient (status: Review)
        ↓
[Navigate to processing]
```

## Code Changes Summary

### Backend (oral-cancer-ai/server/index.js)
- ✅ Added PUT /api/patients/:id endpoint
- ✅ Modified POST to set status "Draft" by default
- ✅ Added validation for doctor ownership

### Frontend (oral-cancer-ai/src/pages/WizardPage.jsx)
- ✅ Added patientId state tracking
- ✅ Added isSaving state for loading indicator
- ✅ Created savePatientData function
- ✅ Modified next function to save before advancing
- ✅ Updated button to show "Save & Next"
- ✅ Added loading state to button
- ✅ Disabled buttons during save

## Conclusion

The "Save & Next" feature provides a robust, user-friendly way to collect patient data with automatic persistence at each step. This ensures data safety and allows users to complete the form at their own pace without fear of data loss.
