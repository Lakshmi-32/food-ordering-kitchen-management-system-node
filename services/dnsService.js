import dns from "node:dns/promises";

export async function lookupDomain(domain) {

    try {

        const result = await dns.lookup(domain);

        return `

========== DOMAIN INFORMATION ==========

Domain : ${domain}

IP Address : ${result.address}

Address Family : IPv${result.family}

========================================

`;

    }

    catch {

        return "Invalid Domain";

    }

}