# Build the slide figures into ../images as SVG.
# Sources are slide versions of the paper figures in dist/naecon2026/figures.
FIGS = 25d_decomposition tshape_example

all: $(FIGS:%=../images/%.svg)

../images/%.svg: %.pdf
	pdftocairo -svg $< $@

%.pdf: %.tex
	pdflatex -interaction=nonstopmode -halt-on-error $< > /dev/null

clean:
	rm -f *.aux *.log *.pdf

.PHONY: all clean
.SECONDARY:
