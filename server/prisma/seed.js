const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Sample Data from our client/src/data/colleges.js
// heavily simplified for this seed script to populate initial DB
const collegesInitial = [
    // CHENNAI
    { college: "CEG - Anna University, Chennai", code: "0001", cutoff: 200.0, branch: "CSE", type: "Govt", region: "Chennai" },
    { college: "CEG - Anna University, Chennai", code: "0001", cutoff: 199.0, branch: "IT", type: "Govt", region: "Chennai" },
    { college: "CEG - Anna University, Chennai", code: "0001", cutoff: 198.5, branch: "ECE", type: "Govt", region: "Chennai" },
    { college: "MIT - Anna University, Chromepet", code: "0004", cutoff: 198.5, branch: "CSE", type: "Govt", region: "Chennai" },
    { college: "MIT - Anna University, Chromepet", code: "0004", cutoff: 197.5, branch: "IT", type: "Govt", region: "Chennai" },
    { college: "SSN College of Engineering, Kalavakkam", code: "1317", cutoff: 198.0, branch: "CSE", type: "Private", region: "Chennai" },
    { college: "Sri Venkateswara College of Engineering (SVCE)", code: "1219", cutoff: 194.5, branch: "CSE", type: "Private", region: "Chennai" },
    { college: "Rajalakshmi Engineering College (REC)", code: "1211", cutoff: 193.0, branch: "CSE", type: "Private", region: "Chennai" },
    { college: "Chennai Institute of Technology", code: "1210", cutoff: 193.5, branch: "CSE", type: "Private", region: "Chennai" },

    // COIMBATORE
    { college: "PSG College of Technology, Coimbatore", code: "2006", cutoff: 199.5, branch: "CSE", type: "Govt Aided", region: "Coimbatore" },
    { college: "PSG College of Technology, Coimbatore", code: "2006", cutoff: 198.5, branch: "IT", type: "Govt Aided", region: "Coimbatore" },
    { college: "Coimbatore Institute of Technology (CIT)", code: "2007", cutoff: 196.0, branch: "CSE", type: "Govt Aided", region: "Coimbatore" },
    { college: "Government College of Technology (GCT), Coimbatore", code: "2005", cutoff: 194.0, branch: "CSE", type: "Govt", region: "Coimbatore" },
    { college: "Sri Krishna College of Engineering (SKCET)", code: "2722", cutoff: 192.5, branch: "CSE", type: "Private", region: "Coimbatore" },
    { college: "Kumaraguru College of Technology (KCT)", code: "2712", cutoff: 193.0, branch: "CSE", type: "Private", region: "Coimbatore" },

    // REGIONAL
    { college: "Thiagarajar College of Engineering (TCE), Madurai", code: "5008", cutoff: 197.0, branch: "CSE", type: "Govt Aided", region: "Madurai" },
    { college: "Government College of Engineering, Salem", code: "2615", cutoff: 185.0, branch: "CSE", type: "Govt", region: "Salem" },
    { college: "Alagappa Chettiar Govt College (ACGCET), Karaikudi", code: "5901", cutoff: 182.0, branch: "CSE", type: "Govt", region: "Karaikudi" },

    // NEW BRANCHES
    { college: "CEG - Anna University, Chennai", code: "0001", cutoff: 197.5, branch: "AI&DS", type: "Govt", region: "Chennai" },
    { college: "SSN College of Engineering, Kalavakkam", code: "1317", cutoff: 196.5, branch: "AI&DS", type: "Private", region: "Chennai" },
    { college: "PSG College of Technology, Coimbatore", code: "2006", cutoff: 198.0, branch: "AI&DS", type: "Govt Aided", region: "Coimbatore" }
];

async function main() {
    console.log('Start seeding ...');

    for (const item of collegesInitial) {
        // 1. Create/Upsert College
        const college = await prisma.college.upsert({
            where: { code: item.code },
            update: {},
            create: {
                code: item.code,
                name: item.college,
                district: item.region, // Assuming region mapped to district for now
                type: item.type
            },
        });

        // 2. Create/Upsert Branch
        // We'll use branch name as code for simplicity if code standard isn't available
        const branchCode = item.branch.toUpperCase().replace(/[^A-Z]/g, '');
        const branch = await prisma.branch.upsert({
            where: { code: branchCode },
            update: {},
            create: {
                code: branchCode,
                name: item.branch
            },
        });

        // 3. Create Community Cutoff (General OC for now, mimicking simple setup)
        // In real app, we would loop through OC, BC, etc.
        await prisma.communityCutoff.create({
            data: {
                collegeId: college.id,
                branchId: branch.id,
                community: "OC",
                cutoff: item.cutoff,
                year: 2025
            }
        });

        // Add a mock BC cutoff slightly lower
        await prisma.communityCutoff.create({
            data: {
                collegeId: college.id,
                branchId: branch.id,
                community: "BC",
                cutoff: item.cutoff - 1.5,
                year: 2025
            }
        });

        console.log(`Created/Updated: ${college.name} - ${branch.name}`);
    }

    console.log('Seeding finished.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
