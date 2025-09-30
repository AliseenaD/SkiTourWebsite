// upload-mountains.ts
import { prisma } from '../utils/prisma';
import * as fs from 'fs';
import * as path from 'path';

interface MountainData {
  id: number;
  name: string;
  location: string;
  picture: string;
  passType: string;
  region: string;
  trails: number;
  lifts: number;
  average_snowfall: number;
  acres: number;
  base_elevation: number;
  summit_elevation: number;
  vertical_drop: number;
}

interface JsonData {
  mountains: MountainData[];
}

async function uploadMountains(): Promise<void> {
  try {
    // Read and parse JSON file
    const jsonPath = path.join(__dirname, 'mountain-standardized.json');
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    const data: JsonData = JSON.parse(jsonData);
    
    console.log(`Loading ${data.mountains.length} mountains...`);
    
    // Upload each mountain
    let successCount = 0;
    let errorCount = 0;
    
    for (const mountain of data.mountains) {
      try {
        await prisma.mountain.upsert({
          where: { name: mountain.name },
          update: {
            location: mountain.location,
            picture: mountain.picture,
            pass: mountain.passType,
            region: mountain.region,
            trails: mountain.trails === -1 ? null : mountain.trails,
            area: mountain.acres === -1 ? null : mountain.acres,
            snowfall: mountain.average_snowfall === -1 ? null : mountain.average_snowfall,
            base: mountain.base_elevation === -1 ? null : mountain.base_elevation,
            summit: mountain.summit_elevation === -1 ? null : mountain.summit_elevation,
            drop: mountain.vertical_drop === -1 ? null : mountain.vertical_drop,
            lifts: mountain.lifts === -1 ? null : mountain.lifts,
          },
          create: {
            name: mountain.name,
            location: mountain.location,
            picture: mountain.picture,
            pass: mountain.passType,
            region: mountain.region,
            trails: mountain.trails === -1 ? null : mountain.trails,
            area: mountain.acres === -1 ? null : mountain.acres,
            snowfall: mountain.average_snowfall === -1 ? null : mountain.average_snowfall,
            base: mountain.base_elevation === -1 ? null : mountain.base_elevation,
            summit: mountain.summit_elevation === -1 ? null : mountain.summit_elevation,
            drop: mountain.vertical_drop === -1 ? null : mountain.vertical_drop,
            lifts: mountain.lifts === -1 ? null : mountain.lifts,
          },
        });
        
        successCount++;
        console.log(`✓ Uploaded: ${mountain.name}`);
      } catch (error) {
        errorCount++;
        console.error(`✗ Error uploading ${mountain.name}:`, error);
      }
    }
    
    console.log(`\nUpload Summary:`);
    console.log(`✓ Successful: ${successCount}`);
    console.log(`✗ Errors: ${errorCount}`);
    
    // Verify upload
    const totalMountains = await prisma.mountain.count();
    console.log(`\nTotal mountains in database: ${totalMountains}`);
    
  } catch (error) {
    console.error('Error uploading mountains:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Run the script
uploadMountains();

/*
To run this TypeScript version:

1. Install dependencies:
   npm install @prisma/client
   npm install -D typescript ts-node @types/node

2. Make sure Prisma is generated:
   npx prisma generate

3. Run with ts-node:
   npx ts-node upload-mountains.ts
*/