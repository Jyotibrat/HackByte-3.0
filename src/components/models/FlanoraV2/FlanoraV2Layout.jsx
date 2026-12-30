import React, { useState, useEffect, useRef } from 'react';
import ChapterNavigation from "../ChapterNavigation";
import { useLocation, useNavigate } from 'react-router-dom';
import FlanoraV2Section from './FlanoraV2Section';
import ModelChapterHeader from '../ModelChapterHeader';
import './FlanoraV2.scss';

const bgImage = "https://images.unsplash.com/photo-1589848315097-ba7b903cc1cc?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const frontImage = "https://assets-global.website-files.com/63ec206c5542613e2e5aa784/643312a6bc4ac122fc4e3afa_main%20home.webp";

const v2Sections = [
  {
    id: 1, hash: 'introduction', title: 'Beyond the bedroom count',
    content: 'What if the kitchen belongs east of the living room? Flanora v1 used the bedroom count to guide image generation. In v2, a brief can also describe how rooms relate to one another.',
    detail: 'Specify a living room, bedrooms, bathrooms, a kitchen or a balcony. Give rooms whole-metre dimensions and place them north, south, east or west of a named room.',
    sample: '1bhk-01', caption: 'A one-bedroom layout',
  },
  {
    id: 2, hash: 'architecture', title: 'From words to walls',
    content: 'A language model turns the brief into a list of rooms in JSON. Python selects a central room, places its neighbours by direction and refines the layout in five passes.',
    detail: 'Shared walls guide door placement. Matplotlib draws each room using a reusable image. Two bedrooms can share artwork while keeping distinct positions and sizes.',
    sample: '3bhk-01', caption: 'Repeated rooms, distinct positions',
  },
  {
    id: 3, hash: 'inference', title: 'Read the plan twice',
    content: '“Place the kitchen east of the living room and a bedroom to its north.” First check how the model interpreted those directions in the JSON. Then look for the kitchen on the right and the bedroom above the living room in the drawing.',
    detail: 'The Colab preview starts with Gemma 4 31B. If the provider returns HTTP 503, it can try another configured model. The notebook identifies which model responded and exports the JSON and PNG together.',
    sample: '4bhk-01', caption: 'Gallery example · independent of the sample brief',
  },
  {
    id: 4, hash: 'evaluation', title: 'Where the plan falls short',
    content: 'All 15 development prompts produced a drawing and JSON. The 13 ordinary requests matched the requested room counts. Two conflicting or invalid briefs were silently changed. Different models handled the batch, so these findings are preliminary.',
    detail: 'Rooms can overlap, doors can miss a connection and the footprint can exceed the intended plot. Review access and dimensions before developing a concept further. These drawings are for ideation only.',
    sample: '5bhk-01', caption: 'A larger layout to inspect for circulation',
  },
  {
    id: 5, hash: 'learn-more', title: 'Explore the collection',
    content: 'Browse 60 selected plans, from studios to five-bedroom homes. Compare the spaces around the living room, then trace a route from each bedroom to the kitchen.',
    detail: 'The Colab research preview is under release review. The collection illustrates a range of results. A formal comparison with v1 is still pending.',
    sample: 'studio-01', caption: 'A studio layout',
  },
];

const previewSections = [
  {
    id: 1, hash: 'introduction', title: 'Room for more',
    content: 'A kitchen and a living room can share a wall and still be a long walk apart. Flanora v2.1 will build on v2’s directional layouts with a focus on how people move between rooms.',
    detail: 'Six more spaces are planned: a dining room, store room, garage, corridor, servant room and puja room.',
    sample: 'test_0000',
  },
  {
    id: 2, hash: 'architecture', title: 'A path through the plan',
    content: 'The proposed workflow keeps the three stages of v2. A language model interprets the brief, Python arranges the rooms and a renderer draws the plan.',
    detail: 'The next step is to check each connection against an actual shared wall. A doorway, an open passage and a solid partition should each lead to a different drawing.',
    sample: 'test_0001',
  },
  {
    id: 3, hash: 'inference', title: 'When a brief conflicts',
    content: 'Imagine asking for a kitchen that opens into the dining room while also requiring a solid wall between them. In v2, the interpretation can quietly drop a requirement.',
    detail: 'The goal for v2.1 is to identify conflicting constraints, explain the problem and let you approve a correction before drawing the layout.',
    sample: 'test_0002',
  },
  {
    id: 4, hash: 'evaluation', title: 'Can you reach every room?',
    content: 'The planned review starts at the entrance. Can you reach each room through real openings? Does a guest have to cross a bedroom to reach a shared bathroom?',
    detail: 'We plan to replay the original v2 room data, then repeat the 15 development prompts. Checks will cover overlap, plot boundaries, directions and access. Results are pending.',
    sample: 'test_0003',
  },
  {
    id: 5, hash: 'learn-more', title: 'Follow the next iteration',
    content: 'Flanora v2.1 is in development. Its gallery currently uses v1 images to preview the layout while we prepare new samples.',
    detail: 'Explore the v2 model to see the starting point for this work, including its generation pipeline and early findings.',
    sample: 'test_0004',
  },
];

const FlanoraV2Layout = ({ preview = false }) => {
  const sectionsData = preview ? previewSections : v2Sections;
  const [isInactive, setIsInactive] = useState(true);
  const { hash, search, pathname, state } = useLocation();
  const navigate = useNavigate();
  const index = sectionsData.findIndex(section => hash === "#" + section.hash);
  const activeSection = sectionsData[index]?.id ?? null;

  // A fresh deep link needs an overview entry too. Preserve it across reloads.
  const initialized = useRef(false);
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    if (activeSection && !state?.fromV2Overview) {
      navigate({ pathname, search }, { replace: true });
      navigate({ pathname, search, hash }, { state: { fromV2Overview: true } });
    }
  }, [activeSection, hash, navigate, pathname, search, state]);

  // Initial animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInactive(false);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const handleSectionClick = (id) => {
    if (activeSection === id) return;
    const section = sectionsData.find((s) => s.id === id);
    if (section) {
      navigate({ search, hash: section.hash }, { state: { fromV2Overview: true } });
    }
  };

  const handleSectionClose = () => {
    if (state?.fromV2Overview) navigate(-1);
    else navigate({ pathname, search }, { replace: true });
  };

  return (
    <div className="flanora-v2-container blueprint-bg flanora-research-page">
      <ModelChapterHeader version={preview ? 'v2.1' : 'v2'}>
        {preview ? 'In development · More room types and better connections between spaces.'
          : 'Residential floor plans guided by room sizes and directions.'}
      </ModelChapterHeader>
      <div
        className={`cont ${isInactive ? 's--inactive' : ''} ${
          activeSection !== null ? 's--el-active' : ''
        }`}
      >
        <div className="cont__inner">
          {sectionsData.map((section) => (
            <FlanoraV2Section
              key={section.id}
              index={section.id}
              section={section}
              preview={preview}
              disabled={activeSection !== null}
              bgImage={bgImage}
              frontImage={frontImage}
              isActive={activeSection === section.id}
              onClick={() => handleSectionClick(section.id)}
              onClose={handleSectionClose}
            />
          ))}
        </div>
        {activeSection !== null && (
          <ChapterNavigation
            previous={sectionsData[index - 1]?.hash}
            next={sectionsData[index + 1]?.hash}
            replace
            chapterState={state}
            onStep={(event, step) => {
              if (sectionsData[index + step] || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              handleSectionClose();
            }}
          />
        )}
      </div>
    </div>
  );
};

export default FlanoraV2Layout;
