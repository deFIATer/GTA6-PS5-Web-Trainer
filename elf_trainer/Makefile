PS5_PAYLOAD_SDK ?= /opt/ps5-payload-sdk

include $(PS5_PAYLOAD_SDK)/toolchain/prospero.mk

ELF := GTA6WebTrainer.elf
CFLAGS := -O2 -Wall -Wno-unused-function -pthread
LDFLAGS := -pthread -lSceIpmi -lSceAppInstUtil -lSceUserService -lSceSystemService

all: $(ELF)

# The UI is compiled into the payload; re-bake it whenever web/ changes.
web_assets.h: ../web/index.html ../web/styles.css ../web/app.js ../tools/gen_web_assets.py
	python3 ../tools/gen_web_assets.py

$(ELF): main.c web_assets.h vehicles_data.h tile_assets.h native_patches.h
	$(CC) $(CFLAGS) -o $@ main.c $(LDFLAGS)

clean:
	rm -f $(ELF)
