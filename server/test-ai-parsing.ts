
const mockResponse = `
Here is the breakdown for your "Birthday Party" task:

1. Plan the guest list 📝
2. Choose venue and date 📅
3. Arrange food and drinks 🍕
4. Prepare music playlist 🎵
5. Decorate the location 🎈
6. Manage invitations and reminders 📧

Category: Personal
Color: #FF0000
Gradient: #FF0000 -> #FF5555
Text: white
Icon: 🎂
Header: Party Plan
`;

function testParsing(content: string) {
    const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    const subtasks: string[] = [];

    console.log("Parsing content...");

    for (const line of lines) {
        // Extract subtasks (lines starting with "1. Action")
        // Regex: Start with number, dot, space, then capture the rest
        const match = line.match(/^\d+\.\s+(.*)$/);

        // Prevent matching metadata lines if they accidentally start with a number (unlikely given format, but good safety)
        if (match && !line.includes('Category:')) {
            console.log(`Matched: "${line}" -> Extracted: "${match[1].trim()}"`);
            subtasks.push(match[1].trim());
        } else {
            console.log(`Ignored: "${line}"`);
        }
    }

    console.log("\nFinal Subtasks:");
    console.log(subtasks);

    if (subtasks.length === 6) {
        console.log("\n✅ SUCCESS: Parsed 6 subtasks correctly.");
    } else {
        console.error(`\n❌ FAILURE: Expected 6 subtasks, got ${subtasks.length}.`);
        process.exit(1);
    }
}

testParsing(mockResponse);
