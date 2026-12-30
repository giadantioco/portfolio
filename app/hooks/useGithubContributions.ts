import { useState, useEffect } from "react";
import { FALLBACK_DAYS, CONTRIBUTIONS_API_URL, type ContributionsResponse } from "@/data/githubData";

export function useGithubContributions() {
    const [allDays, setAllDays] = useState(FALLBACK_DAYS);

    useEffect(() => {
        const controller = new AbortController();

        fetch(CONTRIBUTIONS_API_URL, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) throw new Error("Contributions API error");
                return response.json();
            })
            .then((data: ContributionsResponse) => {
                if (data.contributions.length === 0) throw new Error("No contributions");
                setAllDays(data.contributions);
            })
            .catch(() => {

            });

        return () => controller.abort();
    }, []);

    return allDays;
}
