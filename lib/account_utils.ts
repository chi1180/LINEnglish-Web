async function getAccountProfile(access_token: string) {
  const response = await fetch("https://api.line.me/v2/profile", {
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  });

  if (response.ok) {
    const result = await response.json();
    // console.log(`[--DEBUG--] response is : ${JSON.stringify(response)}`);

    return result;
  }

  throw new Error(
    "Something went wrong in getAccountProfile : ".concat(
      JSON.stringify(response),
    ),
  );
}

export { getAccountProfile };
