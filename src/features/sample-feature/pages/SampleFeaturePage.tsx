"use client";

import { Button } from "@mui/material";
import { useSampleFeatures } from "../hooks/useSampleFeatures";

export default function SampleFeaturePage() {
    const {  saveSampleFeature } = useSampleFeatures();
    return (
        <div>
            <p className="text-lg">Sample feature page for scaffolding</p>
            <Button onClick={() => saveSampleFeature(false)}>Save Sample Feature RestAPI (MOCK)</Button>
            <Button onClick={() => saveSampleFeature(true)}>Save Sample Feature GraphQL (MOCK)</Button>
        </div>

    );
}
