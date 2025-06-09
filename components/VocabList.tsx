"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Play, Volume2, AlertCircle } from "lucide-react";
import type { VocabListProps } from "./props";
import type { DictApiResponseCase } from "@/lib/data_types";

export function VocabList({ data }: VocabListProps) {
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const playAudio = async (audioUrl: string) => {
    if (playingAudio === audioUrl) {
      setPlayingAudio(null);
      return;
    }

    try {
      const audio = new Audio(audioUrl);
      setPlayingAudio(audioUrl);

      audio.onended = () => setPlayingAudio(null);
      audio.onerror = () => setPlayingAudio(null);

      await audio.play();
    } catch (error) {
      console.error("Audio playback failed:", error);
      setPlayingAudio(null);
    }
  };

  const renderErrorCase = (item: DictApiResponseCase) => (
    <fieldset className="border border-destructive rounded-lg p-6 bg-destructive/5">
      <legend className="px-2 text-lg font-semibold text-destructive flex items-center gap-2">
        <AlertCircle className="w-5 h-5" />
        {item.title || "Error"}
      </legend>
      <div className="space-y-3">
        {item.message && (
          <p className="text-muted-foreground">{item.message}</p>
        )}
        {item.resolution && (
          <p className="text-sm text-muted-foreground font-medium">
            <span className="text-foreground">Resolution:</span>{" "}
            {item.resolution}
          </p>
        )}
      </div>
    </fieldset>
  );

  const renderWordEntry = (item: DictApiResponseCase) => (
    <fieldset className="border border-border rounded-lg p-6 bg-card">
      <legend className="px-2 text-2xl font-bold text-foreground">
        {item.word}
      </legend>

      <div className="space-y-6">
        {/* Phonetics Section */}
        {(item.phonetic || item.phonetics?.length > 0) && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground">
              Pronunciation
            </h3>

            {item.phonetic && item.phonetics?.length < 1 && (
              <div className="flex items-center gap-2">
                <code className="bg-muted px-2 py-1 rounded text-sm font-mono">
                  {item.phonetic}
                </code>
              </div>
            )}

            {item.phonetics?.map((phonetic, index) => (
              <div key={index.toString()} className="flex items-center gap-3">
                <code className="bg-muted px-2 py-1 rounded text-sm font-mono">
                  {phonetic.text}
                </code>
                {phonetic.audio && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => playAudio(phonetic.audio || "")}
                    className="flex items-center gap-1"
                  >
                    {playingAudio === phonetic.audio ? (
                      <Volume2 className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                    Play
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Origin Section */}
        {item.origin && (
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Origin</h3>
            <p className="text-muted-foreground italic">{item.origin}</p>
          </div>
        )}

        {/* Meanings Section */}
        {item.meanings?.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Meanings</h3>

            {item.meanings.map((meaning, meaningIndex) => (
              <Card
                key={meaningIndex.toString()}
                className="border-l-4 border-l-primary"
              >
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <Badge variant="secondary" className="text-sm font-medium">
                      {meaning.partOfSpeech}
                    </Badge>

                    <div className="space-y-3">
                      {meaning.definitions?.map((definition, defIndex) => (
                        <div key={defIndex.toString()} className="space-y-2">
                          <p className="text-foreground leading-relaxed">
                            <span className="font-medium">{defIndex + 1}.</span>{" "}
                            {definition.definition}
                          </p>

                          {definition.example && (
                            <p className="text-muted-foreground italic pl-4 border-l-2 border-muted">
                              <span className="font-medium not-italic">
                                Example:
                              </span>{" "}
                              "{definition.example}"
                            </p>
                          )}

                          {definition.synonyms?.length > 0 && (
                            <div className="flex flex-wrap gap-1 pl-4">
                              <span className="text-sm font-medium text-muted-foreground">
                                Synonyms:
                              </span>
                              {definition.synonyms.map((synonym, synIndex) => (
                                <Badge
                                  key={synIndex.toString()}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {synonym}
                                </Badge>
                              ))}
                            </div>
                          )}

                          {definition.antonyms?.length > 0 && (
                            <div className="flex flex-wrap gap-1 pl-4">
                              <span className="text-sm font-medium text-muted-foreground">
                                Antonyms:
                              </span>
                              {definition.antonyms.map((antonym, antIndex) => (
                                <Badge
                                  key={antIndex.toString()}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {antonym}
                                </Badge>
                              ))}
                            </div>
                          )}

                          {defIndex < meaning.definitions.length - 1 && (
                            <Separator className="my-2" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </fieldset>
  );

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Dictionary Results
        </h1>
        <p className="text-muted-foreground">
          {data.length} {data.length === 1 ? "entry" : "entries"} found
        </p>
      </div>

      {data.map((item, index) => (
        <div key={index.toString()}>
          {item.title || item.message
            ? renderErrorCase(item)
            : renderWordEntry(item)}
        </div>
      ))}
    </div>
  );
}
