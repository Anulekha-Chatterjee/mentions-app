const fetchUSersData = async () => {
    const response = await fetch('/api/mentions');
    const data = await response.json();
    return data;
}

export { fetchUSersData };