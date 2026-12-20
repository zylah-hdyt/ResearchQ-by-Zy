#!/usr/bin/env python3
"""Thin wrapper: the maintained script is .claude/skills/researchq-video-intelligence/scripts/whisper_words.py
usage: python3 -I video/tools/whisper_words.py <audio> --lang en|id|auto   (--lang is required, no silent default)"""
import os, runpy, sys
runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../.claude/skills/researchq-video-intelligence/scripts/whisper_words.py"), run_name="__main__")
