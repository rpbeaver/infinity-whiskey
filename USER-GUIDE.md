# Infinity Bottle - User Guide

Welcome to Infinity Bottle, your personal bourbon tracking application! This guide will help you get started and make the most of your infinity bottle journey.

## What is an Infinity Bottle?

An "infinity bottle" is a single bottle where you continuously add small pours from different bourbons, creating a unique, ever-evolving blend. This app helps you track what you've added, see your blend composition, and monitor your collection statistics.

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Navigating the App](#navigating-the-app)
3. [Adding Bottles](#adding-bottles)
4. [Viewing Your Collection](#viewing-your-collection)
5. [Understanding Statistics](#understanding-statistics)
6. [Managing Your Bottles](#managing-your-bottles)
7. [Tips & Best Practices](#tips--best-practices)

---

## Getting Started

### Accessing the Application

1. Open your web browser
2. Navigate to: **http://localhost:3000**
3. The app should load with the Infinity Bottle interface

### First Time Setup

When you first open the app, you'll see:
- An empty bottle visualization (or sample data if the database was initialized with samples)
- Three navigation tabs: **Bottle**, **History**, and **Stats**
- Two buttons to add bottles: **Scan Label** and **Add Manual**

---

## Navigating the App

The application has three main views:

### 1. Bottle View (Main Screen)

**What you'll see:**
- A visual representation of your infinity bottle
- Current volume displayed in ml
- Blend composition bar showing percentage of each bourbon
- Liquid level that rises as you add more

**Interactive Elements:**
- Hover over blend segments to see bottle names and percentages
- Visual updates in real-time when you add or remove bottles

### 2. History View

**What you'll see:**
- Complete list of all bottles you've added
- Each entry shows:
  - Bourbon name
  - Distillery
  - Proof
  - Age statement
  - Volume added (in ml)
  - Date added
  - Your tasting notes

**Features:**
- Bottles are listed in reverse chronological order (newest first)
- Remove button for each bottle
- Detailed information at a glance

### 3. Stats View

**What you'll see:**
- **Total Bottles Added**: Count of all pours you've added
- **Total Volume**: Combined ml in your infinity bottle
- **Average Proof**: Mean alcohol proof across all bottles
- **Unique Distilleries**: Number of different distilleries

These statistics update automatically whenever you add or remove a bottle.

---

## Adding Bottles

There are two ways to add bourbon to your infinity bottle:

### Method 1: Scan Label (Mock Feature)

**How to use:**
1. Click the **"Scan Label"** button
2. Click the camera placeholder or upload an image
3. Select a photo of the bourbon label

**Note:** This is currently a demo feature that will add a sample bottle (Buffalo Trace). In a future version, this could use AI to recognize bottle labels automatically.

### Method 2: Add Manual (Recommended)

**How to use:**
1. Click the **"Add Manual"** button
2. Fill out the form:

   **Required Fields:**
   - **Bourbon Name**: The name of the whiskey (e.g., "Eagle Rare 10 Year")
   - **Volume Added (ml)**: How much you poured in (e.g., 60)

   **Optional Fields:**
   - **Distillery**: Who makes it (e.g., "Buffalo Trace Distillery")
   - **Proof**: Alcohol content (e.g., "90")
   - **Age Statement**: How long it was aged (e.g., "10 years" or "NAS" for no age statement)
   - **Notes**: Your tasting notes or observations

3. Click **"Add to Bottle"**

**Tips for Volume:**
- A standard pour is about 44-60ml (1.5-2 oz)
- Most people add 30-90ml per bottle
- Be consistent with your measurements

---

## Viewing Your Collection

### Understanding the Bottle Visualization

**Liquid Level:**
- The bottle displays up to 750ml (a standard bottle size)
- As you add pours, the liquid level rises
- Color gradient represents the blend

**Blend Composition Bar:**
- Horizontal bar below the bottle
- Each segment represents one bourbon you've added
- Width = percentage of that bourbon in your blend
- Different colors for easy differentiation
- Hover to see exact percentages

**Volume Display:**
- Large number shows total ml
- Updates instantly when you add/remove bottles

### Reading the History

Each bottle entry shows:
- **Header**: Name and volume
- **Details Grid**:
  - Distillery information
  - Proof (alcohol content)
  - Age statement
  - Date you added it
- **Notes**: Your personal observations
- **Remove Button**: To delete the entry

---

## Understanding Statistics

### Total Bottles Added
- Counts every time you've added a pour
- If you add the same bourbon twice, it counts as 2

### Total Volume
- Sum of all ml added
- Maximum recommended: 750ml (full bottle)
- Consider leaving room for more additions

### Average Proof
- Mean alcohol content across all your bottles
- Only calculates from bottles with numeric proof values
- Helps you understand the strength of your blend

### Unique Distilleries
- Counts distinct distilleries
- Great way to track diversity in your blend
- Adding from different distilleries increases variety

---

## Managing Your Bottles

### Removing a Bottle

**Why remove a bottle?**
- You made a mistake entering data
- You want to track what you've consumed
- You're starting fresh

**How to remove:**
1. Go to the **History** tab
2. Find the bottle you want to remove
3. Click **"Remove from History"**
4. Confirm the deletion

**Important:** This permanently removes the entry. There's no undo.

### Editing a Bottle

Currently, the app doesn't support editing. To change a bottle's information:
1. Note the details
2. Remove the bottle
3. Add it again with correct information

---

## Tips & Best Practices

### For Your Infinity Bottle

1. **Start Small**: Begin with 3-5 different bourbons to establish a base
2. **Add Gradually**: Pour 30-60ml at a time
3. **Track Everything**: Even small additions can change the blend
4. **Taste Regularly**: Notice how the flavor evolves
5. **Document Notes**: Record your impressions while tasting

### For Using the App

1. **Be Precise with Volume**: Use a measuring tool for accuracy
2. **Add Notes**: Future you will appreciate tasting observations
3. **Review Stats**: Monitor your blend's characteristics
4. **Check the Blend Bar**: Ensure good variety in your mix
5. **Backup Data**: Your browser stores the data; consider screenshotting important stats

### Bourbon Selection Tips

1. **Vary Proof**: Mix different alcohol contents for complexity
2. **Different Ages**: Combine young and aged bourbons
3. **Mix Mashbills**: Try different grain recipes (high rye, wheated, etc.)
4. **Various Distilleries**: Each has unique characteristics
5. **Flavor Profiles**: Balance sweet, spicy, fruity, and oaky notes

---

## Troubleshooting

### "Failed to load bottles" Error

**Problem**: Frontend can't reach the backend
**Solution**:
- Check that backend server is running (http://localhost:3001)
- Verify frontend is running on port 3000
- Refresh the page

### Bottle Not Appearing After Adding

**Problem**: Data didn't save
**Solution**:
- Check browser console for errors
- Verify all required fields were filled
- Check that backend database connection is working

### Statistics Not Updating

**Problem**: Stats show old data
**Solution**:
- Refresh the page
- Check the History tab to verify bottles were added
- Make sure backend is connected to database

### Can't Remove a Bottle

**Problem**: Remove button doesn't work
**Solution**:
- Refresh the page and try again
- Check browser console for errors
- Verify backend connection

---

## Sample Data

The app comes with 3 sample bottles:

1. **Buffalo Trace** - 60ml, 90 proof, 8 years
2. **Maker's Mark** - 45ml, 90 proof, NAS
3. **Woodford Reserve** - 50ml, 90.4 proof, NAS

**Total**: 155ml, ~90.1 average proof, 3 distilleries

You can remove these and start fresh, or build upon them!

---

## Keyboard Shortcuts

Currently, the app is mouse/touch-driven. Keyboard shortcuts may be added in future versions.

---

## Data Privacy

- All data is stored locally in your PostgreSQL database
- No data is sent to external servers
- Your bourbon collection is private
- Backup your database regularly to prevent data loss

---

## Getting Help

If you encounter issues:

1. Check this guide first
2. Review the browser console for error messages
3. Verify servers are running (backend on :3001, frontend on :3000)
4. Check `DEVELOPMENT.md` for technical troubleshooting
5. Ensure database is properly set up (see `DATABASE-SETUP.md`)

---

## Future Features

Planned enhancements:
- Real AI-powered label scanning
- Export data to CSV/PDF
- Tasting notes with ratings
- Flavor profile visualization
- Recommendation engine
- Mobile app version
- Backup and restore functionality

---

**Happy Bourbon Tracking! 🥃**

*Remember: Drink responsibly and track meticulously!*
