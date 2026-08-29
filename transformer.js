const rawUserData = [
  { id: 1, full_name: " Alex Rivera ", email: "alex.r@example.com", role: "admin", status: "active", scores: [88, 92, 95] },
  { id: 2, full_name: "jordan smith", email: "jordan.s@example.com", role: "user", status: "inactive", scores: [70, 65, 68] },
  { id: 3, full_name: " TAYLOR SWIFT ", email: "taylor.s@example.com", role: "user", status: "active", scores: [99, 100, 98] },
  { id: 4, full_name: "Morgan Lee", email: "morgan.l@example.com", role: "editor", status: "active", scores: [82, 85, 80] },
  { id: 5, full_name: "samuel green", email: "sam.g@example.com", role: "user", status: "pending", scores: [60, 62, 58] },
  { id: 6, full_name: " Casey Vance ", email: "casey.v@example.com", role: "editor", status: "inactive", scores: [78, 81, 75] },
  { id: 7, full_name: "PATRICK STAR", email: "patrick.s@example.com", role: "user", status: "active", scores: [55, 50, 60] },
  { id: 8, full_name: " Riley Quinn", email: "riley.q@example.com", role: "admin", status: "active", scores: [91, 89, 94] }
];

const cleanProfiles =(rawData) => {
    return rawData.map(user => {
        const full_name = user.full_name.trim().split(' ').map(name => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()).join(' ');
        //.trim() removes whitespace from both ends of the string.
        //.split(' ') splits the full name into first and last then maps them out,
        // for both -> uses charAt(index:0) to capitalize the first letter, 
        // slices the name at index 1 and sets the rest to lowercase
        //join the make the capital letter and the rest of the string a single string again for

        const average_score = user.scores.reduce((accumulator, score) => {
            return accumulator + score;
        }, 0) / user.scores.length;
        //.reduce(accumulator, score) => accumulator + score, 0)  sums up all the scores in the array for each user. 
        // accumulator:  current sum of scores, score: current score being added. 0 is the initial value of the accumulator.
        //divide by number of scores that were added up to get avg

        return { ...user, full_name, average_score }; 
        //return the full_name with proper formating and add average_score to users without changing the original data
    });
    
}

const filterActiveUsers = (profiles) => {
    return profiles.filter(user => user.status === "active");
    //.filter() only returns users that match the condition
}

const updateUserRole = (cleanProfiles, userId, newRole) => {
    return cleanProfiles.map(user => {
        if (user.id === userId) { 
            //find correct user 
          
            return { ...user, role: newRole }; 
            //update user's role
        }
        return; 
        //if user not found do nothing or add error handling later
    });
}; 

const countUsersByRole =(profiles) => {
    return profiles.reduce((roleCounts, user) =>{
        const role = user.role; 
        //get role for current user

        roleCounts[role] = (roleCounts[role] || 0) + 1; 
        //roleCounts is a list of accumulated counts 
        //increment the count for the current users role if it is already in the list
        // or
        //if not found add the role and set its count to 0 before incrementing it to 1

        return roleCounts 
        //return list of roles and the number of users for each
    }, []);
}//initialize as empty list

const logUserDirectory = (userList) => 
    {
        userList.forEach(user =>{
            console.log("[ID " + user.id +"] " + user.full_name + 
                " (" + user.role.toUpperCase() + ") - Avg Score: " + //set role to all caps
                user.average_score.toPrecision(4) + " | Status: " + // only print the first 2 decimals 
                user.status.toUpperCase()); //set status to all caps
            //print description to console for each user
        });
};

console.log("=== 1. Cleaned Data ===");
const cleaned = cleanProfiles(rawUserData);
console.log(cleaned);

console.log("\n=== 2. Active Users Only ===");
const activeUsers = filterActiveUsers(cleaned);
console.log(activeUsers);

console.log("\n=== 3. Updated User Role ===");
const updatedList = updateUserRole(cleaned, 2, "admin");
console.log("Original User 2 Role:", cleaned[1].role); // Should still be 'user'
console.log("Updated User 2 Role:", updatedList[1].role); // Should be 'admin'

console.log("\n=== 4. Role Counts ===");
const roleCounts = countUsersByRole(cleaned);
console.log(roleCounts);

console.log("\n=== 5. User Directory Report ===");
logUserDirectory(cleaned);

