export async function updateNameInDB(newName) {
    await new Promise((resolve) => setTimeout(resolve, 2000))
    if (newName.toLowerCase().includes("error")) {
        throw new Error("Invalid name")
    }
    localStorage.setItem("name", JSON.stringify(newName))
    return newName
}